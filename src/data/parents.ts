type Entry = { title: string; body: string[] };
type Copy = { title: string; intro: string; guides: Entry[]; sayTitle: string; instead: string; tryThis: string; say: [string, string][]; faqTitle: string; faqs: Entry[] };

export const PARENTS: Record<"en" | "hi", Copy> = {
  en: {
    title: "You do not need to know every job",
    intro: "Many of the careers on this site did not exist when you were in school. What your child needs from you is time, questions and a calm house.",
    guides: [
      { title: "Choosing a stream after 10th", body: ["Look at which subject they open first, not only at marks. A child who enjoys a subject will put in the hours it takes.", "Science keeps the most careers open, but two unhappy years are a high price for that. More than half of the careers here accept any stream.", "If you are unsure, keep Maths. It is the subject that is hardest to add later."] },
      { title: "Jobs you have not heard of", body: ["Ask your child to show you one person who does the job, and what that person made this month. It is easier to judge than a job title.", "Then ask three things: who pays for this work, how do people start, and what do they do if it slows down?"] },
      { title: "The exam year", body: ["Agree on one plan B in advance and write it down. Knowing there is another road makes the main one easier to walk.", "Meals, sleep and an hour outside help marks more than one more test series.", "If your child stops eating, sleeping or talking, that comes before any exam. Tele-MANAS, the government's mental health helpline, is free on 14416."] },
      { title: "Money", body: ["Ask for the full cost: tuition, hostel, travel, books and equipment, for every year.", "Before you sign with a private college or academy, check that it is approved, and speak to two students who finished there."] },
    ],
    sayTitle: "Small changes in how you say it",
    instead: "Instead of", tryThis: "Try",
    say: [["What will people say?", "What would a normal day in this job look like?"], ["Your cousin got 95.", "Which part of this subject is hard for you?"], ["There is no money in that.", "Shall we find out together what people earn?"], ["Just decide.", "What do you need to know before you can decide?"]],
    faqTitle: "Parents often ask",
    faqs: [
      { title: "How can I help my child choose the right career?", body: ["Listen first. Help them try things, and arrange a conversation with someone who does the work. Share your worries, but let the choice be theirs."] },
      { title: "What if they change their mind later?", body: ["Many people do. Writing, working with people and being good with numbers go with them wherever they move, so earlier years are not wasted."] },
      { title: "How much do 10th board marks matter?", body: ["They help decide which stream and school are open. After 12th, most colleges look at 12th marks or an entrance exam instead."] },
      { title: "Are newer careers safe?", body: ["Some are and some are not, as with older ones. Skills that several employers want are safer than any single job title."] },
    ],
  },
  hi: {
    title: "आपको हर नौकरी के बारे में जानना ज़रूरी नहीं",
    intro: "इस साइट के कई करियर तब थे ही नहीं जब आप स्कूल में थे। आपके बच्चे को आपसे समय, सवाल और घर में शांति चाहिए।",
    guides: [
      { title: "दसवीं के बाद स्ट्रीम चुनना", body: ["सिर्फ़ अंक मत देखिए। देखिए कि बच्चा सबसे पहले कौन-सी किताब खोलता है। जो विषय पसंद होता है, उसमें मेहनत अपने आप होती है।", "साइंस से सबसे ज़्यादा रास्ते खुले रहते हैं, पर उसके लिए दो साल दुखी रहना महँगा सौदा है। यहाँ के आधे से ज़्यादा करियर किसी भी स्ट्रीम से हो सकते हैं।", "अगर तय न हो पाए, तो गणित रखिए। बाद में इसे जोड़ना सबसे मुश्किल होता है।"] },
      { title: "वे नौकरियाँ जिनका नाम आपने नहीं सुना", body: ["बच्चे से कहिए कि वह इस काम को करने वाला एक व्यक्ति दिखाए, और यह भी कि उसने इस महीने क्या बनाया। नाम से ज़्यादा यह समझ में आता है।", "फिर तीन बातें पूछिए: इस काम के पैसे कौन देता है, लोग शुरुआत कैसे करते हैं, और काम कम हो जाए तो क्या करते हैं?"] },
      { title: "परीक्षा का साल", body: ["एक दूसरा रास्ता पहले से तय करके लिख लीजिए। दूसरा रास्ता पता हो, तो पहले पर चलना आसान होता है।", "समय पर खाना, नींद और रोज़ एक घंटा बाहर रहना, एक और टेस्ट सीरीज़ से ज़्यादा काम आता है।", "अगर बच्चा खाना, सोना या बात करना बंद कर दे, तो परीक्षा से पहले उस पर ध्यान दीजिए। सरकार की मुफ़्त मानसिक स्वास्थ्य हेल्पलाइन टेली-मानस का नंबर 14416 है।"] },
      { title: "पैसा", body: ["पूरा ख़र्च पूछिए: फ़ीस, हॉस्टल, आना-जाना, किताबें और सामान, हर साल का।", "किसी निजी कॉलेज या अकादमी में दाख़िले से पहले देखिए कि उसे मान्यता मिली है या नहीं, और वहाँ से पढ़ चुके दो छात्रों से बात कीजिए।"] },
    ],
    sayTitle: "बात वही, तरीक़ा थोड़ा अलग",
    instead: "इसके बजाय", tryThis: "यह कहिए",
    say: [["लोग क्या कहेंगे?", "इस नौकरी में एक आम दिन कैसा होता है?"], ["तुम्हारे भाई के 95 आए।", "इस विषय में तुम्हें क्या मुश्किल लगता है?"], ["इसमें पैसा नहीं है।", "चलो, साथ में पता करें कि लोग कितना कमाते हैं?"], ["बस, अब फ़ैसला करो।", "फ़ैसला करने से पहले तुम्हें क्या जानना है?"]],
    faqTitle: "माता-पिता अक्सर पूछते हैं",
    faqs: [
      { title: "मैं सही करियर चुनने में बच्चे की मदद कैसे करूँ?", body: ["पहले सुनिए। उसे चीज़ें आज़माने दीजिए और उस काम को करने वाले किसी व्यक्ति से बात करवाइए। अपनी चिंता ज़रूर बताइए, पर चुनाव उसका रहने दीजिए।"] },
      { title: "अगर बाद में मन बदल जाए तो?", body: ["बहुत लोगों का बदलता है। लिखना, लोगों के साथ काम करना और हिसाब में अच्छा होना हर जगह साथ जाता है, इसलिए पहले के साल बेकार नहीं जाते।"] },
      { title: "दसवीं के बोर्ड के अंक कितने ज़रूरी हैं?", body: ["इनसे तय होता है कि कौन-सी स्ट्रीम और कौन-सा स्कूल मिल सकता है। बारहवीं के बाद ज़्यादातर कॉलेज बारहवीं के अंक या प्रवेश परीक्षा देखते हैं।"] },
      { title: "क्या नए करियर सुरक्षित हैं?", body: ["पुराने करियर की तरह, कुछ हैं और कुछ नहीं। जिस हुनर की ज़रूरत कई कंपनियों को हो, वह किसी एक पद के नाम से ज़्यादा सुरक्षित है।"] },
    ],
  },
};
