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
  const highFocusWords = ['kod', 'ders', 'matematik', 'sınav', 'proje', 'analiz', 'fizik', 'yazılım', 'deneme', 'kimya', 'geometri', 'tyt', 'ayt'];
  const lowFocusWords = ['kitap', 'yürüyüş', 'müzik', 'dinlenme', 'dizi', 'film', 'su', 'mola', 'uyku', 'esne'];

  if (highFocusWords.some((word) => lowerPrompt.includes(word))) {
    effortLevel = 'Beyin Yükü: Sev. 5';
  } else if (lowFocusWords.some((word) => lowerPrompt.includes(word))) {
    effortLevel = 'Beyin Yükü: Sev. 1';
  }

  return {
    success: true,
    data: {
      isValidTask: true,
      timeSlot,
      effortLevel,
      taskTip: null,
      isSimulated: true,
    },
  };
}

export async function generateGeminiPlan(
  promptText: string,
  _userPlan: string = 'basic',
  existingHabits: { title: string; suggestedTime?: string }[] = []
) {
  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      console.error('❌ [Gemini] API Key bulunamadı! Vercel Environment Variables kontrol et.');
      return generateSimulatedPlan(promptText);
    }

    const scheduleContext =
      existingHabits.length > 0
        ? existingHabits
            .map((h) => `- ${h.title} (${h.suggestedTime || 'saat belirsiz'})`)
            .join('\n')
        : 'Henüz planlanmış görev yok.';

    const ai = new GoogleGenAI({ apiKey });
    const systemPrompt = `
Sen Akeon uygulamasının akıllı görev planlayıcısısın.
Gelen girdi: "${promptText}"

Bugünün mevcut görevleri (ÇAKIŞMA OLMAMASI GEREKEN SAATLER):
${scheduleContext}

ÖNCELİKLİ DOĞRULAMA (EN KRİTİK KURAL):
- Girdi Türkçe veya İngilizce herhangi bir dilde:
  * selamlaşma/sohbet ise (ör: "selam", "yo whats up", "naber", "hey gemini", "how are you"),
  * küfür, hakaret, argo veya yazım hatasıyla gizlenmiş küfür ise (ör: "oruspu seni", "orospu", "amk", "siktir", "dickhead", "cock", "hoe", "fuck you", "wtf"),
  * rastgele harfler/anlamsız metin ise (ör: "asdfg", "12345"),
  * ya da somut bir günlük görev/alışkanlık/ders/spor/rutin DEĞİLSE:
  Kesinlikle planlama YAPMA ve SADECE şu JSON'ı döndür:
  {
    "isValidTask": false,
    "taskTip": "Lütfen sohbet, argo veya anlamsız metin yerine somut bir görev girin (örn: 30 dk kitap okuma)."
  }

Eğer girdi gerçek ve yapılabilir bir görevse:
1. "isValidTask": true olarak işaretle.
2. Görev metninde bir süre belirtilmişse (ör. "30 dk", "45 dakika", "1.5 saat", "2 saat"), 'timeSlot' başlangıç ve bitiş saatleri arasındaki fark TAM OLARAK o süreye eşit olmalıdır.
3. Süre belirtilmemişse görevin gerçekçi ve standart süresini seç (ör. TYT denemesi 165 dk, AYT denemesi 180 dk, uyku 8 saat, su içme 10 dk, derin ders 60-90 dk, yürüyüş 30-45 dk).
4. Metinde zaman ifadesi varsa (sabah, öğle, akşam, gece, yatmadan önce), 'timeSlot' o zaman dilimine uygun olmalıdır. Ayrıca yukarıdaki mevcut görevlerin saatleriyle KESİNLİKLE çakışmamalıdır.
5. 'effortLevel' sadece 1 ile 5 arasında tam sayı içermeli ve "Beyin Yükü: Sev. X" formatında olmalıdır.
6. 'taskTip' 2-3 cümlelik, klişe tavsiyelerden ("telefonunu sessize al", "süre tut" gibi tek başına yüzeysel ifadelerden) kaçınan; doğrudan bu göreve ve gerekiyorsa önceki/sonraki görevlerle ilişkisine özel (ör. yoğun bir sınav/kodlama bloğundan sonra zihni toparlamak gibi) somut bir strateji içeren pratik bir Türkçe ipucu olmalıdır.

SADECE şu JSON formatında yanıt ver:
{
  "isValidTask": true,
  "timeSlot": "18:00 - 20:45",
  "effortLevel": "Beyin Yükü: Sev. 5",
  "taskTip": "TYT çözerken tek bir soruda 1.5 dakikadan fazla takılıp kalmak yerine işaretleyip geçerek turlama tekniğini uygula. İlk turda tüm kolay ve orta soruları bitirmek hem moralini yükseltir hem de kalan sürede zor problemlere daha sakin dönmeni sağlar."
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

      if (parsedData.isValidTask === false) {
        return {
          success: true,
          data: {
            isValidTask: false,
            timeSlot: null,
            effortLevel: null,
            taskTip: parsedData.taskTip || 'Lütfen geçerli ve somut bir görev girin.',
            isSimulated: false,
          },
        };
      }

      return {
        success: true,
        data: {
          isValidTask: true,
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

export async function evaluateFocusLevelAction(
  dayHabits: { title: string; level?: number; suggestedTime?: string }[]
): Promise<number | null> {
  if (!dayHabits || dayHabits.length < 4) return null;

  const fallbackCalc = () => {
    const totalLevel = dayHabits.reduce((acc, curr) => acc + (curr.level || 3), 0);
    return Math.min(5, Math.max(1, Math.round(totalLevel / dayHabits.length)));
  };

  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) return fallbackCalc();

  try {
    const ai = new GoogleGenAI({ apiKey });
    const habitDescriptions = dayHabits
      .map((h) => `${h.title} (Beyin Yükü: ${h.level || 3}/5, Saat: ${h.suggestedTime || '-'})`)
      .join(', ');

    const prompt = `
Sen Akeon uygulamasının nöro-bilişsel AI analizörüsün.
Kullanıcının bugünkü görev listesi ve yoğunluğu: [${habitDescriptions}].
Günün görev çeşitliliğini, ders/iş yükünü, dinlenme aralıklarını ve zorluk derecelerini dikkate alarak kullanıcının bugünkü "Zihinsel Odak Seviyesini" (1 ile 5 arasında tam sayı) belirle.
SADECE RAKAM YAZ (Örn: 4). Başka hiçbir kelime veya açıklama yazma.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    const parsed = parseInt(response.text?.trim() || '', 10);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 5) {
      return parsed;
    }
    return fallbackCalc();
  } catch (err) {
    console.error('❌ [Gemini] evaluateFocusLevelAction hatası:', err);
    return fallbackCalc();
  }
}

export async function generateRealtimeTipAction(level: number | null, isTr: boolean): Promise<string> {
  if (!level) return '';

  const fallbackTips: Record<number, string> = {
    1: isTr
      ? 'Anlık Analiz: Zihinsel enerjin bugün düşük seviyede. Hafif yürüyüş ve kitap okuma gibi düşük beyin yükü gerektiren rutinlere odaklan.'
      : 'AI Tip: Mental energy is low today. Focus on light activities like 15-minute walks or light reading.',
    2: isTr
      ? 'Anlık Analiz: Hafif-orta zihinsel moddasın. Bugün rutin tekrar dersleri ve kelime ezberleri için harika bir gün.'
      : 'AI Tip: Light-moderate focus state. Ideal for vocabulary reviews and routine revision.',
    3: isTr
      ? 'Anlık Analiz: Dengeli odak seviyesindesin. Pomodoro tekniği ile 1.5 saatlik verimli ders veya proje oturumunu kolayca tamamlayabilirsin.'
      : 'AI Tip: Balanced focus state. Use Pomodoro to comfortably complete study blocks.',
    4: isTr
      ? 'Anlık Analiz: Yüksek zihinsel performans modundasın! Beyin karmaşık mantık yürütmeye ve ağır problem çözmeye hazır.'
      : 'AI Tip: High cognitive performance! Your brain is primed for complex logic and problem solving.',
    5: isTr
      ? 'Anlık Analiz: MAKSİMUM DERİN ODAK! Bildirimleri kapat, DND moduna geç ve en az 2 saatlik kesintisiz deneme sınavı seansı başlat.'
      : 'AI Tip: PEAK FLOW STATE! Enable DND mode and initiate an uninterrupted deep study block.',
  };

  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) return fallbackTips[level] || fallbackTips[3];

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = isTr
      ? `Kullanıcının AI tarafından analiz edilmiş anlık zihinsel odak seviyesi: ${level}/5. Bu seviyedeki bir öğrenci/çalışan için tam şu an uygulanabilecek 2-3 cümlelik kişiselleştirilmiş, somut strateji içeren, özgün bir AI ritim ve odak tavsiyesi üret. Sadece tavsiye metnini yaz.`
      : `User's AI-evaluated real-time mental focus level is ${level}/5. Write a 2-3 sentence personalized, actionable rhythm and focus tip in English with a concrete strategy. Return only the tip text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        maxOutputTokens: 256,
        temperature: 0.7,
      },
    });

    const text = response.text?.trim();
    if (text && text.length > 20) return text;
    return fallbackTips[level] || fallbackTips[3];
  } catch (err) {
    console.error('❌ [Gemini] generateRealtimeTipAction hatası:', err);
    return fallbackTips[level] || fallbackTips[3];
  }
}
