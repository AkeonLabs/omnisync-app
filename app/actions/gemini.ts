'use server';

import { GoogleGenAI } from '@google/genai';

function parseDurationMinutes(text: string): number | null {
  const lower = text.toLowerCase();

  const hourMatch = lower.match(/(\d+(?:[.,]\d+)?)\s*(?:saat|st|hours|hour|h)\b/);
  if (hourMatch) {
    const val = parseFloat(hourMatch[1].replace(',', '.'));
    if (!isNaN(val) && val > 0) return Math.round(val * 60);
  }

  const minMatch = lower.match(/(\d+)\s*(?:dk|dakika|min|mins|minute|minutes)\b/);
  if (minMatch) {
    const val = parseInt(minMatch[1], 10);
    if (!isNaN(val) && val > 0) return val;
  }

  return null;
}

function formatMinutes(totalMin: number): string {
  const normalized = ((totalMin % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60).toString().padStart(2, '0');
  const m = (normalized % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
}

function generateSimulatedPlan(promptText: string) {
  const lowerPrompt = promptText.toLowerCase();

  let startMin = 14 * 60; // Varsayılan 14:00
  let defaultDuration = 60;

  if (lowerPrompt.includes('uyku') || lowerPrompt.includes('uyu')) {
    startMin = 23 * 60;
    defaultDuration = 8 * 60;
  } else if (lowerPrompt.includes('yatmadan') || lowerPrompt.includes('gece') || lowerPrompt.includes('akşam')) {
    startMin = 21 * 60 + 30;
  } else if (lowerPrompt.includes('sabah') || lowerPrompt.includes('erken')) {
    startMin = 8 * 60 + 30;
  } else if (lowerPrompt.includes('öğle')) {
    startMin = 12 * 60 + 30;
  }

  const detectedDuration = parseDurationMinutes(lowerPrompt) ?? defaultDuration;
  const timeSlot = `${formatMinutes(startMin)} - ${formatMinutes(startMin + detectedDuration)}`;

  let effortLevel = 'Beyin Yükü: Sev. 3';
  const highFocusWords = ['kod', 'ders', 'matematik', 'sınav', 'proje', 'analiz', 'fizik', 'yazılım', 'deneme', 'kimya', 'geometri'];
  const lowFocusWords = ['kitap', 'yürüyüş', 'müzik', 'dinlenme', 'dizi', 'film', 'su', 'mola', 'uyku', 'esne'];

  if (highFocusWords.some((word) => lowerPrompt.includes(word))) {
    effortLevel = 'Beyin Yükü: Sev. 5';
  } else if (lowFocusWords.some((word) => lowerPrompt.includes(word))) {
    effortLevel = 'Beyin Yükü: Sev. 1';
  }

  return {
    success: true,
    data: {
      timeSlot,
      effortLevel,
      taskTip: null,
      isSimulated: true,
    },
  };
}

export async function generateGeminiPlan(promptText: string, userPlan: string = 'basic') {
  try {
    if (userPlan === 'basic' || userPlan === 'free') {
      return generateSimulatedPlan(promptText);
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      console.error('❌ [Gemini] API Key bulunamadı! Vercel Environment Variables kontrol et.');
      return generateSimulatedPlan(promptText);
    }

    const ai = new GoogleGenAI({ apiKey });
    const systemPrompt = `
Sen Akeon uygulamasının akıllı görev planlayıcısısın.
Gelen görev: "${promptText}"

KESİN KURALLAR:
1. Görev metninde bir süre belirtilmişse (ör. "30 dk", "45 dakika", "1.5 saat", "2 saat"), 'timeSlot' başlangıç ve bitiş saatleri arasındaki fark TAM OLARAK o süreye eşit olmalıdır.
2. Süre belirtilmemişse görevin doğasına uygun gerçekçi bir süre seç (ör. uyku 8 saat, su içme 10 dk, derin ders 60-90 dk, yürüyüş 30-45 dk).
3. Metinde zaman ifadesi varsa (sabah, öğle, akşam, gece, yatmadan önce), 'timeSlot' o zaman dilimine uygun olmalıdır.
4. 'effortLevel' sadece 1 ile 5 arasında tam sayı içermeli ve "Beyin Yükü: Sev. X" formatında olmalıdır.
5. 'taskTip' en fazla 1-2 cümlelik, doğrudan bu göreve özel, pratik ve eyleme geçirici bir Türkçe ipucu olmalıdır.

SADECE şu JSON formatında yanıt ver:
{
  "timeSlot": "21:00 - 22:00",
  "effortLevel": "Beyin Yükü: Sev. 3",
  "taskTip": "Görevin odağını bozmamak için telefonunu sessize al."
}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    if (response.text) {
      const cleanJson = response.text.replace(/```json|```/g, '').trim();
      const parsedData = JSON.parse(cleanJson);
      return {
        success: true,
        data: {
          timeSlot: parsedData.timeSlot || generateSimulatedPlan(promptText).data.timeSlot,
          effortLevel: parsedData.effortLevel || 'Beyin Yükü: Sev. 3',
          taskTip: parsedData.taskTip || null,
          isSimulated: false,
        },
      };
    }

    console.warn('⚠️ [Gemini] Boş yanıt döndü, simülasyona geçiliyor.');
    return generateSimulatedPlan(promptText);
  } catch (error) {
    console.error('❌ [Gemini] generateGeminiPlan Hatası:', error);
    return generateSimulatedPlan(promptText);
  }
}
