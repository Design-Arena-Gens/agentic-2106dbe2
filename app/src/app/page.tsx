"use client";

import { useEffect, useMemo, useState } from "react";

type Segment = {
  id: number;
  mark: string;
  frameTitle: string;
  visual: string;
  voiceover: string;
  sfx: string;
  duration: string;
};

const segments: Segment[] = [
  {
    id: 1,
    mark: "0-5 सेकंड",
    duration: "5s",
    frameTitle: "सूर्योदय और महक",
    visual:
      "सुबह की पहली किरणें, खिड़की से आती हल्की हवा, रसोई में रखी चाय की केतली से उठती भाप।",
    voiceover:
      "सुबह की पहली किरण के साथ, रागिनी स्पार्क हर्बल चाय की महक घर को जगा दे।",
    sfx: "पंछियों की चहचहाहट, हल्की हवा की आवाज़।",
  },
  {
    id: 2,
    mark: "5-10 सेकंड",
    duration: "5s",
    frameTitle: "कामकाजी माँ",
    visual:
      "अनुराधा जल्दी-जल्दी लैपटॉप बैग और बच्चे के टिफ़िन को देखते हुए। कैमरा उसके चेहरे के तनाव पर रुकता है।",
    voiceover:
      "अनुराधा के दिन की दौड़ शुरू होने से पहले उसे चाहिए एक सुकून भरा ठहराव।",
    sfx: "हल्का पियानो, मॉर्निंग एम्बिएंस।",
  },
  {
    id: 3,
    mark: "10-15 सेकंड",
    duration: "5s",
    frameTitle: "पहला घूंट",
    visual:
      "वह चाय का पहला घूंट लेती है, कैमरा कप से उठते भाप के साथ अंदर के हर्बल मिश्रण पर ज़ूम करता है।",
    voiceover:
      "अदरक, तुलसी और लेमनग्रास का संतुलित मेल, जिससे हर घूंट में मिले प्रकृति की ऊर्जा।",
    sfx: "हल्की भाप की सिज़ल, मुलायम स्ट्रिंग्स।",
  },
  {
    id: 4,
    mark: "15-20 सेकंड",
    duration: "5s",
    frameTitle: "परिवार की मुस्कान",
    visual:
      "बच्चा दौड़ते हुए आता है, पति अखबार लेकर बैठता है। तीनों साथ हँसते हुए चाय की चुस्की लेते हैं।",
    voiceover:
      "जैसे ही कप हाथों में आता है, परिवार की मुस्कानें और बातचीत बहने लगती हैं।",
    sfx: "हँसी की ध्वनि, कपों की हल्की खनखनाहट।",
  },
  {
    id: 5,
    mark: "20-25 सेकंड",
    duration: "5s",
    frameTitle: "उत्पाद क्लोज़-अप",
    visual:
      "रागिनी स्पार्क पैक पर स्लो पैन, सामग्री की स्क्रीन-ओवर लेयर: 100% प्राकृतिक जड़ी-बूटियाँ, नो रिफाइंड शुगर।",
    voiceover:
      "100% प्राकृतिक जड़ी-बूटियों से बनी, बिना चीनी की मिलावट। हर कप में दो गुना अधिक ऐंटिऑक्सीडेंट।",
    sfx: "सॉफ्ट उभरती चाइम।",
  },
  {
    id: 6,
    mark: "25-30 सेकंड",
    duration: "5s",
    frameTitle: "टैगलाइन और कॉल टू एक्शन",
    visual:
      "परिवार बालकनी में सूरज की रोशनी में चाय पकड़े, स्क्रीन पर टैगलाइन एनिमेट होकर आती है।",
    voiceover:
      "रागिनी स्पार्क हर्बल चाय — हर सुबह को दें नई ऊर्जा। आज ही अपने नज़दीकी सुपरमार्केट और ऑनलाइन स्टोर पर उपलब्ध।",
    sfx: "उत्साह जगाती सिंथ और वाद्य ताल।",
  },
];

const voiceoverScript = segments
  .map((segment) => segment.voiceover)
  .join(" ");

const keyNotes = [
  {
    title: "मुख्य संदेश",
    points: [
      "प्राकृतिक और स्वस्थ सुबह की शुरुआत",
      "व्यस्त परिवार के लिए तेज़ लेकिन संतुलित समाधान",
      "विश्वास और अपनापन के साथ ब्रांड की पहचान",
    ],
  },
  {
    title: "ब्रांड टोन",
    points: ["गर्माहट", "यथार्थ", "ऊर्जावान प्रेरणा"],
  },
  {
    title: "लक्षित दर्शक",
    points: [
      "25-40 वर्ष के युवा माता-पिता",
      "स्वास्थ्य-सचेत शहरी परिवार",
      "तेज़ जीवनशैली वाले कामकाजी प्रोफेशनल",
    ],
  },
];

const productionNotes = [
  "कलर पैलेट: सुनहरी सुबह (एम्बर) से गर्म टेराकोटा तक का ग्रेडिएंट।",
  "कप और केतली पर भाप को मैक्रो शॉट में कैप्चर करें ताकि गर्माहट महसूस हो।",
  "बैकग्राउंड म्यूजिक में बाँसुरी और हल्की ताल का मिश्रण रखें ताकि भारतीयता झलके।",
  "स्क्रीन पर उत्पाद लाभों को किर्निंग के साथ साफ़ टाइपोग्राफी में दिखाएँ।",
];

export default function Home() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supportMessage, setSupportMessage] = useState<string | null>(null);

  const handleVoiceoverToggle = () => {
    if (typeof window === "undefined") {
      return;
    }

    const synth = window.speechSynthesis;
    if (!synth) {
      setSupportMessage("आपके ब्राउज़र में वॉइस-ओवर सुविधा उपलब्ध नहीं है।");
      return;
    }

    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(voiceoverScript);
    utterance.lang = "hi-IN";
    utterance.rate = 1;
    utterance.pitch = 1.05;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synth.cancel();
    synth.speak(utterance);
    setSupportMessage(null);
    setIsSpeaking(true);
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      return () => undefined;
    }

    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const totalDuration = useMemo(
    () =>
      segments.reduce((acc, segment) => acc + parseInt(segment.duration, 10), 0),
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-200 via-rose-100 to-slate-100 text-slate-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 sm:px-10 lg:px-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/30 bg-white/70 p-10 shadow-xl backdrop-blur-xl">
          <div className="absolute -top-32 -right-20 h-64 w-64 rounded-full bg-amber-300/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-rose-300/40 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-1 text-sm font-semibold text-rose-600">
                नए लॉन्च का टीवीसी कॉन्सेप्ट
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                रागिनी स्पार्क हर्बल चाय – <span className="text-rose-600">30 सेकंड टीवीसी</span>
              </h1>
              <p className="text-lg text-slate-700">
                सुबह की हलचल में सुकून और ऊर्जा का मिला-जुला एहसास। यह टीवी कमर्शियल शहरी
                परिवार की रोज़मर्रा की दौड़ को गले लगाते हुए रागिनी स्पार्क की गर्माहट और
                प्राकृतिक शक्ति को सामने लाता है।
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl bg-slate-900 text-white p-6 shadow-lg">
              <span className="text-sm uppercase tracking-[0.2em] text-white/60">
                कुल अवधि
              </span>
              <span className="text-4xl font-bold">{totalDuration} सेकंड</span>
              <button
                type="button"
                onClick={handleVoiceoverToggle}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-500 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                {isSpeaking ? "वॉइस-ओवर बंद करें" : "वॉइस-ओवर सुनें"}
              </button>
              {supportMessage ? (
                <span className="text-xs text-white/70">{supportMessage}</span>
              ) : (
                <span className="text-xs text-white/70">
                  बेहतर अनुभव के लिए Chrome या Safari जैसे ब्राउज़र में सुनें।
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
          <div className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-lg backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-slate-900">सीन-बाय-सीन ब्रेकडाउन</h2>
              <span className="text-xs uppercase tracking-[0.2em] text-rose-500">
                स्टोरीबोर्ड
              </span>
            </div>
            <div className="mt-8 space-y-6">
              {segments.map((segment) => (
                <div
                  key={segment.id}
                  className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
                        {segment.mark}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900">
                        {segment.frameTitle}
                      </h3>
                    </div>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                      {segment.duration}
                    </span>
                  </div>
                  <dl className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                    <div>
                      <dt className="font-semibold text-slate-900">दृश्य</dt>
                      <dd>{segment.visual}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900">वॉइस-ओवर</dt>
                      <dd>{segment.voiceover}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900">साउंड डिजाइन</dt>
                      <dd>{segment.sfx}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-lg backdrop-blur">
              <h2 className="text-2xl font-semibold text-slate-900">टोन और पोज़िशनिंग</h2>
              <div className="mt-6 space-y-5">
                {keyNotes.map((note) => (
                  <div key={note.title} className="rounded-2xl bg-white/90 p-5 shadow-sm">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
                      {note.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                      {note.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-rose-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/40 bg-slate-900 p-8 text-white shadow-lg">
              <h2 className="text-2xl font-semibold">फिल्म का एमोशनल आर्क</h2>
              <p className="mt-4 text-sm text-white/80">
                उत्सुकता → सुकून → जुड़ाव → प्रेरित कार्रवाई। कैमरा मूवमेंट हाथ से बने, गर्म
                दृश्य टोन को गहराई देता है, जबकि रोशनी बदलती है ठंडी नीली सुबह से सुनहरे सूर्योदय तक।
              </p>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
                    टैगलाइन
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    “हर सुबह की पहली सीख – रागिनी स्पार्क, ऊर्जा के साथ सुकून।”
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
                    कॉल टू एक्शन
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    डिजिटल और रिटेल स्क्रीन के लिए QR कोड वेरिएंट तैयार करें जो सीधे ई-कॉमर्स
                    शॉप पर ले जाए।
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-lg backdrop-blur">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <h2 className="text-2xl font-semibold text-slate-900">पूरी वॉइस-ओवर स्क्रिप्ट</h2>
              <p className="text-base leading-relaxed text-slate-700">
                {voiceoverScript}
              </p>
            </div>
            <div className="flex h-full w-full max-w-sm flex-col gap-4 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
              <span className="text-xs uppercase tracking-[0.2em] text-white/60">
                अतिरिक्त जानकारी
              </span>
              <ul className="space-y-3 text-sm text-white/80">
                <li>• वॉइस-ओवर कलाकार: गर्म, विश्वस्त महिला आवाज़</li>
                <li>• शूट लोकेशन: प्राकृतिक रोशनी वाला आधुनिक भारतीय घर</li>
                <li>• डिलीवरी: 4K (16:9) एवं सोशल कटडाउन (9:16, 15s)</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr,1.2fr]">
          <div className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-lg backdrop-blur">
            <h2 className="text-2xl font-semibold text-slate-900">प्रोडक्शन नोट्स</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700">
              {productionNotes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-rose-500" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-800 p-8 text-white shadow-lg">
            <div className="absolute -top-20 right-24 h-40 w-40 rounded-full bg-rose-400/40 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-amber-400/40 blur-3xl" />
            <div className="relative z-10 space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                मीडिया योजना
              </p>
              <h2 className="text-3xl font-semibold">मल्टी-टच कैंपेन विस्तार</h2>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  • 15s कटडाउन: मुख्य कैमरा मोमेंट्स के साथ तेज़ एडिट, डिजिटल प्लेटफॉर्म्स के
                  लिए।
                </li>
                <li>
                  • स्टोरीज़/रील्स: पर्दे के पीछे की शूटिंग, चाय बनाने के स्लोमो शॉट्स।
                </li>
                <li>
                  • आउट-ऑफ़-होम: सूर्योदय थीम पर बिलबोर्ड, टैगलाइन एवं QR कोड के साथ।
                </li>
              </ul>
              <p className="text-sm text-white/70">
                यह रचना टीवी, डिजिटल और सोशल कटडाउन में एक समान भावनात्मक धुन बनाए रखती है ताकि
                उपभोक्ता हर चैनल पर ब्रांड को पहचान सके।
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
