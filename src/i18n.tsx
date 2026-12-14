import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type Language =
  | 'en'
  | 'hi'
  | 'bn'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'pa'
  | 'ta'
  | 'te'
  | 'ur'

export const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' },
  { code: 'mr', label: 'मराठी' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'ur', label: 'اردو' },
]

type AdditionalLanguage = Exclude<Language, 'en' | 'hi'>

const translationLoaders: Record<
  AdditionalLanguage,
  () => Promise<{ default: Record<string, string> }>
> = {
  bn: () => import('./translations/bn.ts'),
  gu: () => import('./translations/gu.ts'),
  kn: () => import('./translations/kn.ts'),
  ml: () => import('./translations/ml.ts'),
  mr: () => import('./translations/mr.ts'),
  pa: () => import('./translations/pa.ts'),
  ta: () => import('./translations/ta.ts'),
  te: () => import('./translations/te.ts'),
  ur: () => import('./translations/ur.ts'),
}

const hindi: Record<string, string> = {
  'Main navigation': 'मुख्य नेविगेशन',
  'Goodway navigation': 'गुडवे नेविगेशन',
  'Open navigation menu': 'नेविगेशन मेनू खोलें',
  'Close navigation menu': 'नेविगेशन मेनू बंद करें',
  Rides: 'सवारी',
  Delivery: 'डिलीवरी',
  Drive: 'ड्राइव करें',
  Business: 'व्यवसाय',
  More: 'और',
  Safety: 'सुरक्षा',
  'About us': 'हमारे बारे में',
  'Partner with us': 'हमारे साझेदार बनें',
  Blog: 'ब्लॉग',
  Careers: 'करियर',
  Contact: 'संपर्क',
  'Log in': 'लॉग इन',
  Register: 'रजिस्टर करें',
  'Sign up': 'साइन अप करें',
  Language: 'भाषा',
  English: 'अंग्रेज़ी',
  Hindi: 'हिन्दी',
  'Choose your preferred language': 'अपनी पसंदीदा भाषा चुनें',
  'Wherever the day takes you, we’ll help you find a good way there.':
    'दिन आपको कहीं भी ले जाए, वहाँ पहुँचने का अच्छा रास्ता हम खोजने में मदद करेंगे।',
  Explore: 'देखें',
  Home: 'होम',
  'All services': 'सभी सेवाएँ',
  'Drive with Goodway': 'गुडवे के साथ ड्राइव करें',
  'For business': 'व्यवसाय के लिए',
  'Our rides': 'हमारी सवारियाँ',
  'More ways to go': 'जाने के और तरीके',
  'Our values': 'हमारे मूल्य',
  'Ride safety': 'सवारी सुरक्षा',
  Company: 'कंपनी',
  'Every journey deserves': 'हर सफ़र को चाहिए',
  'a good way to go.': 'जाने का एक अच्छा रास्ता।',
  'A good way to go': 'जाने का एक अच्छा रास्ता',
  'Get in touch': 'संपर्क करें',
  'All rights reserved.': 'सर्वाधिकार सुरक्षित।',

  'Zip through the city and make every minute count.':
    'शहर में तेज़ी से जाएँ और हर मिनट का पूरा उपयोग करें।',
  'A quick, nimble ride for everyday city trips. Beat the rush, take the direct route and get on with your day.':
    'रोज़मर्रा की शहरी यात्राओं के लिए तेज़ और फुर्तीली सवारी। भीड़ से बचें, सीधा रास्ता लें और अपने दिन में आगे बढ़ें।',
  'A motorcycle ready for a quick city journey.':
    'शहर की तेज़ यात्रा के लिए तैयार मोटरसाइकिल।',
  'YOUR QUICK CITY RIDE': 'आपकी तेज़ शहरी सवारी',
  'Quick pickups for short trips': 'छोटी यात्राओं के लिए तेज़ पिकअप',
  'A practical solo ride': 'अकेले सफ़र का सुविधाजनक विकल्प',
  'Fare details before you book': 'बुकिंग से पहले किराये की जानकारी',
  'Daily commutes, quick errands and getting across busy neighbourhoods.':
    'रोज़ का आना-जाना, छोटे काम और व्यस्त इलाकों में सफ़र।',
  'Two-wheeler': 'दोपहिया वाहन',
  'A familiar city favourite, just a tap away.':
    'शहर की जानी-पहचानी सवारी, बस एक टैप दूर।',
  'All the convenience of an auto, with simple booking from your phone. A comfortable choice for getting around town.':
    'ऑटो की सारी सुविधा, अब फ़ोन से आसान बुकिंग के साथ। शहर में आने-जाने का आरामदायक विकल्प।',
  'A city ride moving through an urban street.':
    'शहर की सड़क पर चलती सवारी।',
  'A CITY CLASSIC': 'शहर की पुरानी पसंद',
  'Easy point-to-point booking': 'एक जगह से दूसरी जगह की आसान बुकिंग',
  'A handy option for short trips': 'छोटी यात्राओं का सुविधाजनक विकल्प',
  'Know your fare before you go': 'जाने से पहले किराया जानें',
  'Neighbourhood trips, quick stops and everyday city travel.':
    'आस-पड़ोस की यात्राएँ, छोटे पड़ाव और रोज़ का शहरी सफ़र।',
  'Room to relax, with a ride that’s all yours.':
    'आराम की जगह, और सवारी सिर्फ़ आपकी।',
  'A comfortable cab for city trips, whether you are heading to work, meeting friends or bringing a little extra along.':
    'शहर की आरामदायक कैब—चाहे काम पर जाना हो, दोस्तों से मिलना हो या थोड़ा ज़्यादा सामान ले जाना हो।',
  'YOUR RIDE, YOUR ROUTE': 'आपकी सवारी, आपका रास्ता',
  'Comfortable point-to-point trips': 'आरामदायक सीधी यात्राएँ',
  'Space for your people and bags': 'आपके साथियों और सामान के लिए जगह',
  'Trip details up front': 'यात्रा की जानकारी पहले से',
  'Work commutes, family outings and comfortable door-to-door travel.':
    'काम पर आना-जाना, परिवार के साथ घूमना और आरामदायक घर-से-घर यात्रा।',
  'Air-conditioned cab': 'एयर-कंडीशंड कैब',
  'Plan a pickup or drop-off around your flight. Book your ride ahead and make airport travel one less thing to think about.':
    'अपनी उड़ान के अनुसार पिकअप या ड्रॉप-ऑफ तय करें। पहले से सवारी बुक करें और एयरपोर्ट की चिंता कम करें।',
  'Schedule around your travel plans': 'अपनी यात्रा के अनुसार समय तय करें',
  'Comfortable ride with luggage space': 'सामान रखने की जगह वाली आरामदायक सवारी',
  'Pickup and drop-off in one place': 'पिकअप और ड्रॉप-ऑफ की जानकारी एक जगह',
  'Airport arrivals, departures and early-morning flights.':
    'एयरपोर्ट पर आगमन, प्रस्थान और सुबह की उड़ानें।',
  'Cab options for your group': 'आपके समूह के लिए कैब विकल्प',
  'Take the scenic route, visit family or plan a weekend away. Find an intercity ride that gives your plans room to breathe.':
    'खूबसूरत रास्ता चुनें, परिवार से मिलें या सप्ताहांत की यात्रा बनाएँ। शहरों के बीच ऐसी सवारी पाएँ जो आपकी योजना के साथ चले।',
  'Plan one-way or return journeys': 'एक तरफ़ा या वापसी की यात्रा तय करें',
  'Choose a vehicle for your trip': 'अपनी यात्रा के लिए वाहन चुनें',
  'Trip details before confirmation': 'पुष्टि से पहले यात्रा की जानकारी',
  'Weekend getaways, intercity travel and visits out of town.':
    'सप्ताहांत की सैर, शहरों के बीच यात्रा और शहर से बाहर मुलाक़ातें।',
  'Sedan and spacious cab options': 'सेडान और बड़ी कैब के विकल्प',
  'When your day has a few stops, book a car for a set time instead of arranging a new ride each time.':
    'दिन में कई पड़ाव हों तो हर बार नई सवारी लेने के बजाय तय समय के लिए गाड़ी बुक करें।',
  'A car ready for a full day of plans.': 'पूरे दिन की योजना के लिए तैयार कार।',
  'YOUR DAY, ON YOUR SCHEDULE': 'आपका दिन, आपकी योजना',
  'A car for multiple stops': 'कई पड़ावों के लिए एक गाड़ी',
  'Choose a time package': 'समय का पैकेज चुनें',
  'Plan local trips with ease': 'स्थानीय यात्राएँ आसानी से तय करें',
  'Shopping days, meetings, sightseeing and errands around town.':
    'खरीदारी, मीटिंग, घूमना और शहर के छोटे काम।',
  'Cab with a professional driver': 'पेशेवर ड्राइवर वाली कैब',
  'Share the ride. Make the commute go further.':
    'सवारी साझा करें। रोज़ के सफ़र को बेहतर बनाएँ।',
  'Connect with people heading the same way. Share your commute, split the journey and make better use of every seat.':
    'एक ही दिशा में जाने वाले लोगों से जुड़ें। रोज़ का सफ़र साझा करें और हर सीट का बेहतर उपयोग करें।',
  'Find a ride along your route': 'अपने रास्ते पर सवारी पाएँ',
  'Share everyday commutes': 'रोज़ का सफ़र साझा करें',
  'A more efficient way to travel': 'सफ़र का अधिक कुशल तरीका',
  'Regular commutes and planned journeys with a similar route.':
    'एक जैसे रास्ते पर रोज़ का आना-जाना और तय यात्राएँ।',
  'Shared car ride': 'साझा कार यात्रा',
  'A more considered way to move your team.':
    'अपनी टीम के आने-जाने का बेहतर तरीका।',
  'Keep work travel organised with ride options for teams, meetings and everyday office commutes.':
    'टीम, मीटिंग और रोज़ के कार्यालय सफ़र के लिए सवारी विकल्पों से काम की यात्रा व्यवस्थित रखें।',
  'FOR WORK THAT MOVES': 'चलते काम के लिए',
  'Ride options for teams': 'टीमों के लिए सवारी विकल्प',
  'Support for business travel plans': 'व्यावसायिक यात्रा योजना में सहायता',
  'A simpler way to manage commutes': 'आने-जाने को व्यवस्थित करने का आसान तरीका',
  'Team commutes, client visits and company travel programmes.':
    'टीम का आना-जाना, ग्राहक से मुलाक़ात और कंपनी की यात्रा योजनाएँ।',
  'Flexible ride options': 'लचीले सवारी विकल्प',
  'Send everyday essentials across town with care.':
    'रोज़मर्रा की ज़रूरी चीज़ें ध्यान से शहर में भेजें।',
  'Arrange a local pickup and delivery for the things that need to get across town, from documents to everyday essentials.':
    'दस्तावेज़ों से लेकर रोज़मर्रा की ज़रूरी चीज़ों तक, शहर में भेजने के लिए स्थानीय पिकअप और डिलीवरी तय करें।',
  'A driver navigating through the city.': 'शहर में रास्ता तय करता ड्राइवर।',
  'Local pickup and drop-off details': 'स्थानीय पिकअप और ड्रॉप-ऑफ की जानकारी',
  'A practical option for nearby deliveries': 'पास की डिलीवरी का सुविधाजनक विकल्प',
  'Review the delivery details before continuing':
    'आगे बढ़ने से पहले डिलीवरी की जानकारी जाँचें',
  'Documents, small parcels and everyday items that need a local trip.':
    'दस्तावेज़, छोटे पार्सल और रोज़मर्रा की ऐसी चीज़ें जिन्हें स्थानीय डिलीवरी चाहिए।',
  'Local delivery partner': 'स्थानीय डिलीवरी साझेदार',

  'A LITTLE EASIER, EVERY DAY': 'हर दिन थोड़ा आसान',
  'Good rides.': 'अच्छी सवारियाँ।',
  'Good days.': 'अच्छे दिन।',
  'Running across town, catching a flight, or planning a day out? Tell us where you’re headed and find a ride that fits.':
    'शहर में कहीं जाना हो, उड़ान पकड़नी हो या दिन की योजना बनानी हो? अपनी मंज़िल बताएँ और अपने लिए सही सवारी पाएँ।',
  'City rides': 'शहर की सवारियाँ',
  'Airport trips': 'हवाई अड्डे की यात्राएँ',
  Outstation: 'शहर से बाहर',
  'Explore all ride options': 'सवारी के सभी विकल्प देखें',
  'LET’S FIND YOUR WAY': 'अपना रास्ता चुनें',
  'Where can we take you?': 'आप कहाँ जाना चाहते हैं?',
  'Choose a ride type': 'सवारी का प्रकार चुनें',
  'Bike taxi': 'बाइक टैक्सी',
  Auto: 'ऑटो',
  Cab: 'कैब',
  PICKUP: 'पिकअप',
  'Where should we pick you up?': 'आपको कहाँ से लेना है?',
  'Searching locations...': 'स्थान खोजे जा रहे हैं...',
  'No locations found.': 'कोई स्थान नहीं मिला।',
  'Allow location access': 'लोकेशन की अनुमति दें',
  'It provides your pick-up address': 'इससे आपका पिकअप पता मिल जाएगा',
  'Set location on map': 'मानचित्र पर स्थान चुनें',
  'Search in a different city': 'दूसरे शहर में खोजें',
  'Edit ride locations': 'सवारी के स्थान संपादित करें',
  Cancel: 'रद्द करें',
  'Click the map to set a location.': 'स्थान चुनने के लिए मानचित्र पर क्लिक करें।',
  'Could not access location. Check browser permissions and try again.':
    'आपकी लोकेशन नहीं मिल सकी। ब्राउज़र की अनुमतियाँ जाँचकर फिर कोशिश करें।',
  'Finding a road route…': 'सड़क का रास्ता खोजा जा रहा है…',
  'Could not find a road route. Try different locations.':
    'सड़क का रास्ता नहीं मिला। अलग स्थान चुनकर देखें।',
  'Location search failed. Check your connection and try again.':
    'स्थान खोज नहीं हो सकी। अपना कनेक्शन जाँचें और फिर कोशिश करें।',
  'Select pickup and drop-off locations from the suggestions to continue.':
    'आगे बढ़ने के लिए सुझावों में से पिकअप और ड्रॉप-ऑफ स्थान चुनें।',
  'DROP-OFF': 'ड्रॉप-ऑफ',
  'Where would you like to go?': 'आप कहाँ जाना चाहते हैं?',
  'Show me my options': 'मेरे विकल्प दिखाएँ',
  'A few details, then you’re on your way.': 'कुछ जानकारी दें और फिर चलें।',
  'Add your pickup and destination to continue.':
    'आगे बढ़ने के लिए पिकअप और मंज़िल जोड़ें।',
  'Thanks — your {ride} trip from {pickup} to {destination} is ready to preview. Live booking isn’t connected yet.':
    'धन्यवाद — {pickup} से {destination} तक आपकी {ride} यात्रा का प्रीव्यू तैयार है। अभी लाइव बुकिंग उपलब्ध नहीं है।',
  'MADE FOR THE WAY INDIA MOVES': 'भारत की राहों के लिए बना',
  'SCROLL TO EXPLORE ↓': 'देखने के लिए स्क्रोल करें ↓',
  'GOODWAY RIDES': 'गुडवे की सवारियाँ',
  'One Goodway. Many rides.': 'एक गुडवे। कई सवारियाँ।',
  'A quick, comfortable option for getting around town.':
    'शहर में आने-जाने का तेज़ और आरामदायक विकल्प।',
  'Planned journeys': 'पहले से तय यात्राएँ',
  'Airport trips, time by the hour, or a getaway out of town.':
    'हवाई अड्डे की यात्रा, घंटे के हिसाब से गाड़ी या शहर से बाहर का सफ़र।',
  'Send a local delivery, share a commute or plan work travel.':
    'स्थानीय डिलीवरी भेजें, साथ में सफ़र करें या काम की यात्रा तय करें।',
  'MORE WAYS TO GOODWAY': 'गुडवे के साथ और भी रास्ते',
  'Getting there is just the start.': 'मंज़िल तक पहुँचना तो बस शुरुआत है।',
  'SEND SOMETHING NEARBY': 'पास में कुछ भेजें',
  'Local delivery': 'स्थानीय डिलीवरी',
  'Get documents and everyday essentials across town.':
    'दस्तावेज़ और रोज़मर्रा की ज़रूरी चीज़ें शहर में भेजें।',
  'Explore delivery': 'डिलीवरी देखें',
  'DRIVE WITH GOODWAY': 'गुडवे के साथ ड्राइव करें',
  'Make the road yours': 'सफ़र को अपना बनाएँ',
  'Explore a flexible way to drive with Goodway.':
    'गुडवे के साथ ड्राइव करने का लचीला तरीका जानें।',
  'See driver options': 'ड्राइवर के विकल्प देखें',
  'FOR TEAMS': 'टीमों के लिए',
  'Work trips, made simpler': 'काम की यात्राएँ, अब आसान',
  'Find ride options for commutes, meetings and airport trips.':
    'आना-जाना, मीटिंग और हवाई अड्डे की यात्रा के लिए सवारी चुनें।',
  'Explore business travel': 'व्यावसायिक यात्रा देखें',
  'NO BIG PLAN NEEDED': 'बड़ी योजना की ज़रूरत नहीं',
  'Three little steps.': 'बस तीन आसान कदम।',
  'Then you’re on your way.': 'और आप चलने के लिए तैयार।',
  'A simple way to get from “where to?” to “I’m here.”':
    '“कहाँ जाना है?” से “मैं पहुँच गया” तक का आसान रास्ता।',
  'Choose what suits you': 'अपने लिए सही सवारी चुनें',
  'A quick bike ride, a comfy cab, or a car for the day. Pick your pace.':
    'तेज़ बाइक राइड, आरामदायक कैब या पूरे दिन के लिए गाड़ी। अपनी सुविधा चुनें।',
  'Tell us where you’re going': 'अपनी मंज़िल बताएँ',
  'Add your pickup and destination. For a longer trip, share a little more about the plan.':
    'पिकअप और मंज़िल जोड़ें। लंबी यात्रा के लिए योजना की थोड़ी और जानकारी दें।',
  'Check the details': 'जानकारी जाँचें',
  'Take a moment to review the trip before confirming with your ride provider.':
    'सवारी प्रदाता से पुष्टि करने से पहले यात्रा की जानकारी जाँच लें।',
  'FOR THE PLANS THAT MAKE A DAY': 'दिन को खास बनाने वाली योजनाओं के लिए',
  'Some days call for a little more.': 'कुछ दिनों के लिए थोड़ा और चाहिए।',
  'Browse every ride': 'सभी सवारियाँ देखें',
  'A BETTER WAY TO THE AIRPORT': 'हवाई अड्डे तक पहुँचने का बेहतर तरीका',
  'A smoother start or finish to your journey.':
    'आपकी यात्रा की शुरुआत या अंत को आसान बनाएँ।',
  'GO A LITTLE FURTHER': 'थोड़ा और आगे जाएँ',
  'Make the journey part of the destination.':
    'सफ़र को भी मंज़िल का हिस्सा बनाएँ।',
  'Keep a car close for as long as your plans need.':
    'जितनी देर ज़रूरत हो, गाड़ी अपने साथ रखें।',
  'A passenger getting ready for a city ride.':
    'शहर की सवारी के लिए तैयार यात्री।',
  'A GOOD RIDE STARTS WITH CARE': 'अच्छी सवारी की शुरुआत परवाह से',
  'FEEL READY BEFORE YOU GO': 'जाने से पहले तैयार रहें',
  'Good journeys': 'अच्छी यात्राएँ',
  'start with care.': 'परवाह से शुरू होती हैं।',
  'Every trip feels better when you know the plan. Take a moment to check your ride details and choose what feels right for you.':
    'योजना पता हो तो हर सफ़र बेहतर लगता है। सवारी की जानकारी जाँचें और अपने लिए सही विकल्प चुनें।',
  'Review your trip details before you set off.':
    'निकलने से पहले यात्रा की जानकारी जाँच लें।',
  'Follow local road and seat-belt guidance.':
    'स्थानीय सड़क नियमों और सीट बेल्ट के निर्देशों का पालन करें।',
  'Let someone you trust know about your plans.':
    'किसी भरोसेमंद व्यक्ति को अपनी योजना बताएँ।',
  'Read our safety guide': 'हमारी सुरक्षा गाइड पढ़ें',
  'A FEW THINGS YOU MIGHT BE WONDERING': 'कुछ सवाल जो आपके मन में हो सकते हैं',
  'Good questions.': 'अच्छे सवाल।',
  'Clear answers.': 'साफ़ जवाब।',
  'Still curious? We’d be glad to help once your support details are in place.':
    'और जानना चाहते हैं? सहायता की जानकारी उपलब्ध होने पर हम मदद करेंगे।',
  'What kinds of rides can I explore?': 'मैं किस तरह की सवारियाँ देख सकता हूँ?',
  'Goodway brings together bike taxis, autos, city cabs, airport and outstation trips, hourly rentals, carpools, local deliveries and business travel.':
    'गुडवे पर बाइक टैक्सी, ऑटो, शहर की कैब, एयरपोर्ट और शहर से बाहर की यात्राएँ, घंटे के हिसाब से किराये की गाड़ी, कारपूल, स्थानीय डिलीवरी और व्यावसायिक यात्रा के विकल्प हैं।',
  'Can I book a ride or request a delivery?': 'क्या मैं सवारी बुक या डिलीवरी माँग सकता हूँ?',
  'Not yet. This website is a front-end preview; the ride form does not send a request to drivers or a delivery partner.':
    'अभी नहीं। यह वेबसाइट केवल फ्रंट-एंड प्रीव्यू है; सवारी फ़ॉर्म ड्राइवर या डिलीवरी पार्टनर को अनुरोध नहीं भेजता।',
  'Are all services available in every city?': 'क्या सभी सेवाएँ हर शहर में उपलब्ध हैं?',
  'Availability can vary by service and location. Add your live service-area information before accepting bookings.':
    'उपलब्धता सेवा और स्थान के अनुसार बदल सकती है। बुकिंग शुरू करने से पहले अपनी सेवा-क्षेत्र की जानकारी जोड़ें।',
  'How do I choose the right service?': 'मैं सही सेवा कैसे चुनूँ?',
  'Think about the trip first: a quick solo ride, a little extra room, several stops, or a longer journey. Each service page explains what it’s best suited for.':
    'पहले अपनी यात्रा के बारे में सोचें: जल्दी अकेले जाना, थोड़ी और जगह, कई पड़ाव या लंबा सफ़र। हर सेवा का पेज बताता है कि वह किस काम के लिए सही है।',
  'WHENEVER YOU’RE READY': 'जब भी आप तैयार हों',
  'So, where to?': 'तो, कहाँ जाना है?',
  'Pick the ride that suits your day. We’ll help with the rest.':
    'अपने दिन के हिसाब से सवारी चुनें। बाकी में हम मदद करेंगे।',
  'Find your ride': 'अपनी सवारी खोजें',

  'HOME': 'होम',
  'SERVICES': 'सेवाएँ',
  'Every journey': 'हर सफ़र',
  'has its ride.': 'की अपनी सवारी।',
  'Quick trips, long trips, and all the in-between. Find the service that fits your day.':
    'छोटी यात्राएँ, लंबा सफ़र और इनके बीच सब कुछ। अपने दिन के लिए सही सेवा चुनें।',
  'Explore our rides': 'हमारी सवारियाँ देखें',
  'RIDE': 'सवारी',
  'YOUR': 'आपकी',
  'WAY': 'राह',
  'MADE FOR YOUR EVERYDAY': 'आपके रोज़मर्रा के लिए',
  'Find your kind of': 'अपनी पसंद की',
  'ride.': 'सवारी।',
  'Choose a service to see how it works and what to expect.':
    'सेवा कैसे काम करती है और क्या उम्मीद करें, यह जानने के लिए चुनें।',
  'Discover service': 'सेवा देखें',
  'NOT SURE WHICH TO PICK?': 'समझ नहीं आ रहा क्या चुनें?',
  'Start with where you’re going.': 'अपनी मंज़िल से शुरुआत करें।',
  'Choose a quick city ride for nearby trips, or book a cab for more space, longer journeys and airport travel.':
    'पास की यात्रा के लिए तेज़ शहर की सवारी चुनें या ज़्यादा जगह, लंबी दूरी और एयरपोर्ट के लिए कैब लें।',
  'Browse all rides': 'सभी सवारियाँ देखें',

  'GOODWAY ACCOUNT': 'गुडवे अकाउंट',
  'Create your account.': 'अपना अकाउंट बनाएँ।',
  'Welcome back.': 'वापसी पर स्वागत है।',
  'A Goodway account will help keep your journey details together.':
    'गुडवे अकाउंट में आपकी यात्रा की जानकारी एक जगह रहेगी।',
  'Log in to continue to your Goodway account.':
    'अपने गुडवे अकाउंट में जाने के लिए लॉग इन करें।',
  'Preview only: account access is not connected. Submitting will not send or store your information.':
    'केवल प्रीव्यू: अकाउंट सुविधा अभी जुड़ी नहीं है। सबमिट करने पर आपकी जानकारी न भेजी जाएगी, न सहेजी जाएगी।',
  'Full name': 'पूरा नाम',
  'Your name': 'आपका नाम',
  'Email address': 'ईमेल पता',
  'Password': 'पासवर्ड',
  'Enter your password': 'अपना पासवर्ड दर्ज करें',
  'Confirm password': 'पासवर्ड की पुष्टि करें',
  'Enter your password again': 'पासवर्ड फिर से दर्ज करें',
  'Create account': 'अकाउंट बनाएँ',
  'Already have an account?': 'पहले से अकाउंट है?',
  'New to Goodway?': 'गुडवे पर नए हैं?',
  'Those passwords do not match. Please check and try again.':
    'दोनों पासवर्ड मेल नहीं खाते। जाँचकर फिर कोशिश करें।',
  'This login form is a preview only. Account access is not connected, and your details have not been sent or stored.':
    'यह लॉग इन फ़ॉर्म केवल प्रीव्यू है। अकाउंट सुविधा जुड़ी नहीं है और आपकी जानकारी न भेजी गई, न सहेजी गई।',
  'This registration form is a preview only. Account access is not connected, and your details have not been sent or stored.':
    'यह रजिस्ट्रेशन फ़ॉर्म केवल प्रीव्यू है। अकाउंट सुविधा जुड़ी नहीं है और आपकी जानकारी न भेजी गई, न सहेजी गई।',
  'you@example.com': 'आप@example.com',

  'We believe the': 'हम मानते हैं कि',
  'ride matters.': 'सवारी मायने रखती है।',
  'ABOUT US': 'हमारे बारे में',
  'Goodway is here to make everyday travel feel simpler, more considered and a little more human.':
    'गुडवे रोज़मर्रा की यात्रा को सरल, सोच-समझकर और थोड़ा अधिक मानवीय बनाने के लिए है।',
  'Meet our rides': 'हमारी सवारियों से मिलें',
  'A BETTER WAY TO MOVE': 'आने-जाने का बेहतर तरीका',
  'Because getting there is part of': 'क्योंकि वहाँ पहुँचना भी',
  'the day.': 'दिन का हिस्सा है।',
  'Some days call for a quick ride across town. Others need a little more time, space or planning. We bring different ways to travel together so you can choose what works for you.':
    'कुछ दिनों में शहर के भीतर तेज़ सवारी चाहिए। कुछ में थोड़ा अधिक समय, जगह या योजना। हम आने-जाने के अलग-अलग तरीके साथ लाते हैं ताकि आप अपने लिए सही विकल्प चुन सकें।',
  'Our goal is straightforward: make it easier to plan a ride, understand your options and feel looked after along the way.':
    'हमारा लक्ष्य सरल है: सवारी की योजना आसान बनाना, विकल्प समझाना और सफ़र में आपका ध्यान रखना।',
  'WHAT GUIDES US': 'हमारे मार्गदर्शक मूल्य',
  'People first': 'लोग सबसे पहले',
  'Travel should feel welcoming, considerate and designed around real people.':
    'यात्रा स्वागतपूर्ण, विचारशील और लोगों की ज़रूरतों के अनुसार होनी चाहिए।',
  'Clear by design': 'स्पष्टता हमारी पहचान',
  'We believe you should know what you are booking and what to expect.':
    'आप क्या बुक कर रहे हैं और क्या उम्मीद करें, यह आपको पता होना चाहिए।',
  'Safer journeys': 'सुरक्षित यात्राएँ',
  'We put thoughtful safety practices and helpful support at the heart of every ride.':
    'हर सवारी में हम सोच-समझकर सुरक्षा और सहायक सेवा को प्राथमिकता देते हैं।',
  "LET'S TALK": 'बात करें',
  'Have a question?': 'कोई सवाल है?',
  'We’re here.': 'हम यहाँ हैं।',
  'Visit our contact page': 'हमारा संपर्क पेज देखें',
  'For ride, partnership and career questions, choose the right contact option.':
    'सवारी, साझेदारी या करियर से जुड़े सवालों के लिए सही संपर्क विकल्प चुनें।',

  'A LITTLE PREP GOES A LONG WAY': 'थोड़ी तैयारी बहुत काम आती है',
  'A passenger preparing for a car journey.': 'कार यात्रा की तैयारी करता यात्री।',
  'Feeling ready matters. Here are a few simple things to keep in mind whenever you head out.':
    'तैयार महसूस करना ज़रूरी है। बाहर निकलते समय ध्यान रखने योग्य कुछ आसान बातें।',
  'See the ride checklist': 'सवारी की जाँच सूची देखें',
  'TAKE A MOMENT. GET COMFORTABLE.': 'थोड़ा रुकें। सहज हो जाएँ।',
  'A SIMPLE RIDE CHECKLIST': 'सवारी की आसान जाँच सूची',
  'Before you go,': 'जाने से पहले,',
  'check in.': 'एक बार जाँच लें।',
  'A few thoughtful habits can help you feel more at ease.':
    'कुछ छोटी आदतें आपको अधिक सहज महसूस करा सकती हैं।',
  'Before the ride': 'सवारी से पहले',
  'Make sure the pickup point and trip details match your plans.':
    'पिकअप की जगह और यात्रा की जानकारी अपनी योजना से मिला लें।',
  'As you set off': 'रवाना होते समय',
  'Follow local road guidance and use the safety equipment available for your ride.':
    'स्थानीय सड़क नियमों का पालन करें और उपलब्ध सुरक्षा उपकरणों का उपयोग करें।',
  'Along the way': 'रास्ते में',
  'If you feel uncomfortable, ask to stop somewhere safe and contact someone you trust.':
    'असहज महसूस हो तो सुरक्षित जगह रुकने को कहें और किसी भरोसेमंद व्यक्ति से संपर्क करें।',
  'NEED URGENT HELP?': 'तुरंत मदद चाहिए?',
  'Your safety comes first.': 'आपकी सुरक्षा सबसे पहले।',
  'If there’s immediate danger, move to a safe place and contact your local emergency services.':
    'तत्काल खतरा हो तो सुरक्षित जगह जाएँ और स्थानीय आपातकालीन सेवा से संपर्क करें।',
  'Explore ride options': 'सवारी के विकल्प देखें',
  'TAKE THE TIME YOU NEED': 'जितना समय चाहिए, लें',
  'A good ride should feel': 'अच्छी सवारी आपको',
  'right for you.': 'सही महसूस होनी चाहिए।',
  'Back to Goodway home': 'गुडवे होम पर लौटें',

  'CAREERS AT GOODWAY': 'गुडवे में करियर',
  'Help make the': 'बेहतर बनाने में',
  'next ride better.': 'अपना योगदान दें।',
  'We’re bringing different ways to travel together. If you care about useful ideas, thoughtful service and people, let’s talk.':
    'हम आने-जाने के अलग-अलग तरीकों को साथ ला रहे हैं। अगर आपको उपयोगी विचार, सोच-समझकर की गई सेवा और लोगों की परवाह है, तो बात करें।',
  'Ask about careers': 'करियर के बारे में पूछें',
  'A bright, welcoming space ready for a workday.':
    'काम के दिन के लिए तैयार एक उजला, स्वागतपूर्ण स्थान।',
  'GOOD WORK, DONE TOGETHER': 'मिलकर अच्छा काम',
  'AREAS OF INTEREST': 'रुचि के क्षेत्र',
  'Different skills.': 'अलग-अलग हुनर।',
  'One direction.': 'एक दिशा।',
  'These are areas of work, not a list of confirmed openings. Get in touch to share what you do and what kind of role you’re looking for.':
    'ये काम के क्षेत्र हैं, पक्की रिक्तियों की सूची नहीं। अपने काम और पसंदीदा भूमिका के बारे में बताने के लिए संपर्क करें।',
  'Product & design': 'उत्पाद और डिज़ाइन',
  'Make everyday travel simpler through thoughtful digital experiences.':
    'सोच-समझकर बनाए गए डिजिटल अनुभवों से रोज़ की यात्रा सरल बनाएँ।',
  'City operations': 'शहर संचालन',
  'Help shape dependable services around the needs of local communities.':
    'स्थानीय समुदायों की ज़रूरतों के अनुरूप भरोसेमंद सेवाएँ बनाने में मदद करें।',
  'Customer experience': 'ग्राहक अनुभव',
  'Make each question, journey and interaction feel clear and considered.':
    'हर सवाल, यात्रा और बातचीत को स्पष्ट और सहज बनाएँ।',
  Partnerships: 'साझेदारियाँ',
  'Build good working relationships with the people who move with us.':
    'हमारे साथ आगे बढ़ने वाले लोगों के साथ अच्छे कामकाजी संबंध बनाएँ।',
  'START A CONVERSATION': 'बातचीत शुरू करें',
  'Bring your perspective to the journey.':
    'सफ़र में अपना नज़रिया जोड़ें।',
  'Share your background and the kind of work you’re interested in. We’ll point you to the right conversation.':
    'अपना अनुभव और रुचि का काम बताएँ। हम आपको सही बातचीत तक पहुँचाएँगे।',
  'Contact Goodway': 'गुडवे से संपर्क करें',

  'CONTACT GOODWAY': 'गुडवे से संपर्क करें',
  'Let’s make a': 'आइए एक अच्छा',
  'good connection.': 'संपर्क बनाएँ।',
  'Choose the topic that fits your question and we’ll help you find the right way to get in touch.':
    'अपने सवाल का विषय चुनें और हम सही संपर्क विकल्प खोजने में मदद करेंगे।',
  'HOW CAN WE HELP?': 'हम कैसे मदद कर सकते हैं?',
  'Start with the': 'शुरुआत करें',
  'right team.': 'सही टीम से।',
  'Ride questions': 'सवारी से जुड़े सवाल',
  'Questions about a ride or service? Send a note to our general enquiries address.':
    'सवारी या सेवा के बारे में सवाल हैं? सामान्य पूछताछ के पते पर संदेश भेजें।',
  'Email Goodway': 'गुडवे को ईमेल करें',
  'Tell us about your service, your city and the kind of partnership you have in mind.':
    'अपनी सेवा, शहर और प्रस्तावित साझेदारी के बारे में बताएँ।',
  'Discuss a partnership': 'साझेदारी पर बात करें',
  'Share a little about your experience and the kind of work you would like to explore.':
    'अपने अनुभव और जिस तरह के काम में रुचि है, उसके बारे में बताएँ।',
  'These example email addresses use the reserved .example domain and are not monitored. Replace them with your official contact details before launch.':
    'ये उदाहरण ईमेल पते .example डोमेन का उपयोग करते हैं और इन पर संदेश नहीं देखे जाते। लॉन्च से पहले इन्हें अपने आधिकारिक संपर्क विवरण से बदलें।',
  'NOT SURE WHERE TO START?': 'शुरुआत कहाँ से करें, पता नहीं?',
  'Explore the ways to Goodway.': 'गुडवे के साथ सफ़र के तरीके देखें।',
  'Browse our rides': 'हमारी सवारियाँ देखें',

  'THE GOODWAY JOURNAL': 'गुडवे जर्नल',
  'Stories for the': 'आगे के सफ़र की',
  'road ahead.': 'कहानियाँ।',
  'Practical travel tips, fresh perspectives and little ideas for making every journey feel more considered.':
    'हर यात्रा को बेहतर बनाने के लिए उपयोगी सुझाव, नए नज़रिए और छोटे-छोटे विचार।',
  'Explore stories': 'कहानियाँ देखें',
  'An open landscape along the way to somewhere new.':
    'किसी नई जगह के रास्ते का खुला नज़ारा।',
  'A LITTLE INSPIRATION FOR THE WAY': 'सफ़र के लिए थोड़ी प्रेरणा',
  'NOTES FOR YOUR NEXT JOURNEY': 'आपकी अगली यात्रा के लिए सुझाव',
  'The latest from': 'गुडवे की ताज़ा',
  'Goodway.': 'ख़बरें।',
  'EVERYDAY TRAVEL': 'रोज़मर्रा का सफ़र',
  '4 MIN READ': '4 मिनट का लेख',
  'A calmer commute starts with a little planning.':
    'थोड़ी योजना से रोज़ का सफ़र आसान हो सकता है।',
  'A few small choices can take some of the rush out of getting where you need to be.':
    'कुछ छोटे फैसले मंज़िल तक पहुँचने की जल्दबाज़ी कम कर सकते हैं।',
  'A comfortable car ride through the city.': 'शहर में आरामदायक कार यात्रा।',
  'Start with the details that shape your trip: when you need to arrive, where your pickup will be, and how much time you want to leave for the unexpected. A clear plan can make even a familiar route feel easier.':
    'अपनी यात्रा की ज़रूरी बातों से शुरुआत करें: आपको कब पहुँचना है, पिकअप कहाँ होगा और अनपेक्षित देरी के लिए कितना समय रखना है। साफ़ योजना से जाना-पहचाना रास्ता भी आसान लगता है।',
  'Then choose a ride that fits the day. A quick solo trip, a shared commute and a ride with extra room all call for different things. Check the options and trip details before you set off.':
    'फिर अपने दिन के हिसाब से सवारी चुनें। अकेले जल्दी जाना, साथ में सफ़र करना या अधिक जगह वाली सवारी—हर एक की ज़रूरत अलग होती है। निकलने से पहले विकल्प और यात्रा की जानकारी जाँचें।',
  'TRAVEL NOTES': 'यात्रा के सुझाव',
  '3 MIN READ': '3 मिनट का लेख',
  'Take a little stress out of airport day.':
    'हवाई अड्डे की यात्रा को थोड़ा तनावमुक्त बनाएँ।',
  'Think through timing, luggage and pickup details before your journey begins.':
    'यात्रा शुरू होने से पहले समय, सामान और पिकअप की जानकारी तय करें।',
  'An airplane flying above the clouds.': 'बादलों के ऊपर उड़ता विमान।',
  'Work backwards from your flight time and leave room for traffic, check-in and the unexpected. If you are travelling with other people, agree on the pickup point and make sure everyone has the same plan.':
    'उड़ान के समय से पीछे की ओर योजना बनाएँ और ट्रैफ़िक, चेक-इन व अनपेक्षित देरी के लिए समय रखें। साथ में यात्रा हो तो पिकअप की जगह तय करें और सबको योजना बताएँ।',
  'Keep the practical details close at hand: the terminal, the number of bags and the best place to meet. A few minutes of preparation can make the start or end of a trip feel more settled.':
    'ज़रूरी जानकारी पास रखें: टर्मिनल, बैग की संख्या और मिलने की सही जगह। कुछ मिनट की तैयारी यात्रा की शुरुआत या अंत को सहज बना सकती है।',
  'BETTER TOGETHER': 'साथ में बेहतर',
  'Making a shared commute work for everyone.':
    'साझा सफ़र को सबके लिए आसान बनाएँ।',
  'Simple habits help make shared journeys more comfortable and predictable.':
    'छोटी आदतें साझा सफ़र को अधिक आरामदायक और भरोसेमंद बनाती हैं।',
  'People setting out together for the day.':
    'दिन के लिए साथ निकलते लोग।',
  'A good shared ride starts with clear expectations. Confirm the route and timing, agree on a convenient pickup point, and let the group know if your plans change.':
    'अच्छे साझा सफ़र की शुरुआत साफ़ योजना से होती है। रास्ता और समय तय करें, सुविधाजनक पिकअप जगह चुनें और योजना बदलने पर सबको बताएँ।',
  'Be considerate of everyone’s time and space. Small courtesies—being ready at pickup and keeping communication simple—can make a regular commute easier for the whole group.':
    'सबके समय और जगह का ध्यान रखें। पिकअप पर तैयार रहना और साफ़-सुथरी बातचीत जैसी छोटी बातें रोज़ के सफ़र को पूरी टोली के लिए आसान बनाती हैं।',
  'Read story': 'कहानी पढ़ें',
  'Back to stories': 'कहानियों पर लौटें',

  'Make the road': 'रास्ते को',
  'yours.': 'अपना बनाएँ।',
  'Explore driving opportunities with Goodway. Choose how you want to take part and learn what getting started involves.':
    'गुडवे के साथ ड्राइव करने के अवसर जानें। अपनी भूमिका चुनें और शुरुआत के तरीके समझें।',
  'Ask about driving': 'ड्राइविंग के बारे में पूछें',
  'How it works': 'यह कैसे काम करता है',
  'A driver getting ready for a city trip.': 'शहर की यात्रा के लिए तैयार ड्राइवर।',
  'YOUR DAY. YOUR DRIVE.': 'आपका दिन। आपकी ड्राइव।',
  'A GOOD WAY TO GET STARTED': 'शुरुआत करने का अच्छा तरीका',
  'More flexibility. Clearer next steps.':
    'अधिक लचीलापन। अगले कदम साफ़।',
  'Choose a schedule that suits you': 'अपने लिए सही समय चुनें',
  'Explore a driving routine that works around the rest of your day.':
    'ऐसी ड्राइविंग दिनचर्या चुनें जो आपके बाकी दिन के साथ चले।',
  'Find trips in your area': 'अपने इलाके की यात्राएँ पाएँ',
  'See ride options that match the services and locations you support.':
    'आपकी सेवाओं और इलाकों से मेल खाने वाले सवारी विकल्प देखें।',
  'Get started with clear steps': 'साफ़ कदमों से शुरुआत करें',
  'Know what information is needed before you begin the onboarding process.':
    'शुरुआत से पहले जानें कि पंजीकरण के लिए कौन-सी जानकारी चाहिए।',
  'See if driving with Goodway fits your plans.':
    'जानें कि गुडवे के साथ ड्राइव करना आपकी योजना के लिए सही है या नहीं।',
  'Tell us a little about yourself and your vehicle. Driver onboarding and ride matching are not connected in this preview.':
    'अपने और अपने वाहन के बारे में बताएँ। इस प्रीव्यू में ड्राइवर पंजीकरण और सवारी मिलान जुड़ा नहीं है।',
  'Talk to our team': 'हमारी टीम से बात करें',

  'GOODWAY FOR BUSINESS': 'व्यवसाय के लिए गुडवे',
  'Work moves.': 'काम चलता रहे।',
  'Go well.': 'सफ़र अच्छा हो।',
  'Explore ride options for the people and plans that keep your business moving—from everyday commutes to trips across town.':
    'आपके व्यवसाय को आगे बढ़ाने वाले लोगों और योजनाओं के लिए सवारी विकल्प देखें—रोज़ के आने-जाने से लेकर शहर की यात्राओं तक।',
  'View business rides': 'व्यावसायिक सवारियाँ देखें',
  'A welcoming workspace ready for the day.':
    'दिन के लिए तैयार स्वागतपूर्ण कार्यस्थल।',
  'TRAVEL, THOUGHTFULLY': 'सोच-समझकर की गई यात्रा',
  'MADE FOR WORK THAT MOVES': 'चलते काम के लिए बना',
  'One less thing to figure out on the way.':
    'रास्ते में सोचने की एक बात कम।',
  'Everyday commutes': 'रोज़ का आना-जाना',
  'Give teams a choice of rides for the daily trip to and from work.':
    'टीमों को रोज़ काम पर आने-जाने के लिए सवारी के विकल्प दें।',
  'Meetings around town': 'शहर में मीटिंग',
  'Plan point-to-point rides for appointments, clients and site visits.':
    'मुलाक़ात, ग्राहक और साइट विज़िट के लिए सीधे रास्ते की सवारी तय करें।',
  'Airport journeys': 'हवाई अड्डे की यात्राएँ',
  'Make airport rides part of a clearer travel plan for your team.':
    'अपनी टीम की साफ़ यात्रा योजना में एयरपोर्ट की सवारी भी जोड़ें।',
  'Business travel tools are a preview and need to be connected to your booking and support workflows before launch.':
    'व्यावसायिक यात्रा के टूल प्रीव्यू हैं; लॉन्च से पहले इन्हें बुकिंग और सहायता प्रक्रिया से जोड़ना होगा।',
  'LET’S PLAN THE NEXT TRIP': 'अगली यात्रा की योजना बनाएँ',
  'Find a ride for your workday.': 'काम के दिन के लिए सवारी पाएँ।',
  'Explore business rides': 'व्यावसायिक सवारियाँ देखें',

  'GOODWAY PARTNERS': 'गुडवे साझेदार',
  'Partner': 'साझेदार',
  'Bring your ride service to more people. Join Goodway and help make everyday journeys simpler, friendlier and easier to find.':
    'अपनी सवारी सेवा को अधिक लोगों तक पहुँचाएँ। गुडवे से जुड़ें और रोज़ की यात्रा को सरल, सहज और आसानी से उपलब्ध बनाने में मदद करें।',
  'BETTER, TOGETHER': 'साथ मिलकर बेहतर',
  'Good things happen when we partner.':
    'साझेदारी से अच्छे काम होते हैं।',
  'Get discovered': 'लोगों तक पहुँचें',
  'Put your service in front of riders looking for a better way to go.':
    'बेहतर सफ़र खोज रहे यात्रियों के सामने अपनी सेवा लाएँ।',
  'Reach new places': 'नई जगहों तक पहुँचें',
  'Connect with riders across the areas you serve and the places you want to grow.':
    'अपने सेवा क्षेत्रों और विकास की नई जगहों के यात्रियों से जुड़ें।',
  'Show what makes you special': 'अपनी खासियत दिखाएँ',
  'Share your vehicles, local knowledge and the care your team brings.':
    'अपने वाहन, स्थानीय जानकारी और टीम की परवाह साझा करें।',
  'Make booking easy': 'बुकिंग आसान बनाएँ',
  'Help riders explore your service and find a trip that fits their plans.':
    'यात्रियों को अपनी सेवा देखने और उनकी योजना के अनुसार सफ़र चुनने में मदद करें।',
  'Build trust': 'भरोसा बनाएँ',
  'Set clear expectations with useful details about your service.':
    'अपनी सेवा की उपयोगी जानकारी देकर स्पष्ट अपेक्षाएँ तय करें।',
  'Grow together': 'साथ आगे बढ़ें',
  'Build a lasting partnership focused on better everyday journeys.':
    'रोज़मर्रा के बेहतर सफ़र के लिए टिकाऊ साझेदारी बनाएँ।',
  'BENEFIT': 'फ़ायदा',
  'GOODWAY ON THE GO': 'चलता-फिरता गुडवे',
  'BETTER RIDES, BUILT TOGETHER': 'मिलकर बेहतर सवारियाँ बनाएँ',
  'Your service. More good days.': 'आपकी सेवा। और भी अच्छे दिन।',
  'LET’S BUILD SOMETHING GOOD': 'कुछ अच्छा मिलकर बनाएँ',
  'Ready to partner?': 'साझेदारी के लिए तैयार?',
  'Tell us about your service and the places you help people go.':
    'अपनी सेवा और उन जगहों के बारे में बताएँ जहाँ आप लोगों को पहुँचाते हैं।',

  'City cabs': 'शहर की कैब',
  'Auto rickshaw': 'ऑटो रिक्शा',
  'Airport transfers': 'एयरपोर्ट ट्रांसफ़र',
  'Hourly rentals': 'घंटे के हिसाब से किराये की गाड़ी',
  Carpool: 'कारपूल',
  'Business travel': 'व्यावसायिक यात्रा',
  'A LITTLE MORE ABOUT IT': 'इसके बारे में थोड़ा और',
  'Made for': 'के लिए बना',
  'this kind of day.': 'ऐसे दिन के लिए।',
  'Ask about delivery': 'डिलीवरी के बारे में पूछें',
  'Available in select cities. Check the app for current service availability.':
    'कुछ चुनिंदा शहरों में उपलब्ध। सेवा की मौजूदा उपलब्धता ऐप में देखें।',
  'YOUR DELIVERY': 'आपकी डिलीवरी',
  'YOUR RIDE': 'आपकी सवारी',
  'THREE SIMPLE STEPS': 'तीन आसान कदम',
  'THREE EASY STEPS': 'तीन आसान कदम',
  'Ready, set,': 'तैयार, चलें,',
  'deliver.': 'डिलीवर करें।',
  'See all services': 'सभी सेवाएँ देखें',
  'Plan the pickup': 'पिकअप तय करें',
  'Choose your ride': 'अपनी सवारी चुनें',
  'Add where the item will be collected.': 'सामान कहाँ से लेना है, बताएँ।',
  'Select {service} for your trip.': 'अपनी यात्रा के लिए {service} चुनें।',
  'Add your details': 'अपनी जानकारी जोड़ें',
  'Enter the drop-off location and delivery details.':
    'ड्रॉप-ऑफ की जगह और डिलीवरी की जानकारी दर्ज करें।',
  'Enter where you are and where you are headed.':
    'बताएँ कि आप कहाँ हैं और कहाँ जा रहे हैं।',
  'Review the delivery': 'डिलीवरी की जानकारी जाँचें',
  'Off you go': 'अब चलें',
  'Check the details before continuing.': 'आगे बढ़ने से पहले जानकारी जाँचें।',
  'Review the trip details, then confirm your ride.':
    'यात्रा की जानकारी जाँचें, फिर सवारी की पुष्टि करें।',
  'YOUR DELIVERY IS GOING PLACES': 'आपकी डिलीवरी आगे बढ़ रही है',
  'YOUR DAY IS GOING PLACES': 'आपका दिन आगे बढ़ रहा है',
  'Let’s get it there.': 'इसे वहाँ पहुँचाएँ।',
  'Let’s get you there.': 'आपको वहाँ पहुँचाएँ।',
  'Explore services': 'सेवाएँ देखें',
  'Explore rides': 'सवारियाँ देखें',
  'PEOPLE': 'लोग',
  'FIRST.': 'सबसे पहले।',
  'ALWAYS.': 'हमेशा।',
  SAFETY: 'सुरक्षा',
  'Some days call for': 'कुछ दिनों में चाहिए',
  'a little more.': 'थोड़ा और।',
  'GOODWAY': 'गुडवे',
  'ON THE GO': 'चलता-फिरता',
}

const sharedTranslations: Partial<Record<Language, Record<string, string>>> = {
  bn: {
    'Main navigation': 'প্রধান নেভিগেশন',
    'Open navigation menu': 'নেভিগেশন মেনু খুলুন',
    'Close navigation menu': 'নেভিগেশন মেনু বন্ধ করুন',
    Rides: 'রাইড',
    Delivery: 'ডেলিভারি',
    Drive: 'গাড়ি চালান',
    Business: 'ব্যবসা',
    More: 'আরও',
    Safety: 'নিরাপত্তা',
    'About us': 'আমাদের সম্পর্কে',
    'Partner with us': 'আমাদের সঙ্গে পার্টনার হন',
    Blog: 'ব্লগ',
    Careers: 'ক্যারিয়ার',
    Contact: 'যোগাযোগ',
    'Log in': 'লগ ইন',
    Register: 'নিবন্ধন করুন',
    'Sign up': 'সাইন আপ করুন',
    Language: 'ভাষা',
    'Choose your preferred language': 'আপনার পছন্দের ভাষা বেছে নিন',
    'Searching locations...': 'অবস্থান খোঁজা হচ্ছে...',
    'No locations found.': 'কোনো স্থান পাওয়া যায়নি।',
    'Location search failed. Check your connection and try again.':
      'অবস্থান খোঁজা যায়নি। আপনার সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'এগিয়ে যেতে সাজেশন থেকে পিকআপ এবং গন্তব্য বেছে নিন।',
    Explore: 'ঘুরে দেখুন',
    Home: 'হোম',
    'All services': 'সব পরিষেবা',
    'Drive with Goodway': 'Goodway-এর সঙ্গে গাড়ি চালান',
    'For business': 'ব্যবসার জন্য',
    'Our rides': 'আমাদের রাইড',
    'More ways to go': 'যাতায়াতের আরও উপায়',
    'Our values': 'আমাদের মূল্যবোধ',
    'Ride safety': 'রাইডের নিরাপত্তা',
    Company: 'কোম্পানি',
    'Get in touch': 'যোগাযোগ করুন',
    'All rights reserved.': 'সর্বস্বত্ব সংরক্ষিত।',
  },
  gu: {
    'Main navigation': 'મુખ્ય નેવિગેશન',
    'Open navigation menu': 'નેવિગેશન મેનૂ ખોલો',
    'Close navigation menu': 'નેવિગેશન મેનૂ બંધ કરો',
    Rides: 'રાઇડ્સ',
    Delivery: 'ડિલિવરી',
    Drive: 'ડ્રાઇવ કરો',
    Business: 'વ્યવસાય',
    More: 'વધુ',
    Safety: 'સલામતી',
    'About us': 'અમારા વિશે',
    'Partner with us': 'અમારા ભાગીદાર બનો',
    Blog: 'બ્લોગ',
    Careers: 'કારકિર્દી',
    Contact: 'સંપર્ક',
    'Log in': 'લૉગ ઇન',
    Register: 'નોંધણી કરો',
    'Sign up': 'સાઇન અપ કરો',
    Language: 'ભાષા',
    'Choose your preferred language': 'તમારી પસંદગીની ભાષા પસંદ કરો',
    'Searching locations...': 'સ્થાનો શોધી રહ્યાં છીએ...',
    'No locations found.': 'કોઈ સ્થળ મળ્યું નથી.',
    'Location search failed. Check your connection and try again.':
      'સ્થાન શોધી શકાયું નથી. તમારું કનેક્શન તપાસીને ફરી પ્રયાસ કરો.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'ચાલુ રાખવા માટે સૂચનોમાંથી પિકઅપ અને ગંતવ્ય પસંદ કરો.',
    Explore: 'અન્વેષણ કરો',
    Home: 'હોમ',
    'All services': 'બધી સેવાઓ',
    'Drive with Goodway': 'Goodway સાથે ડ્રાઇવ કરો',
    'For business': 'વ્યવસાય માટે',
    'Our rides': 'અમારી રાઇડ્સ',
    'More ways to go': 'મુસાફરીની વધુ રીતો',
    'Our values': 'અમારા મૂલ્યો',
    'Ride safety': 'રાઇડની સલામતી',
    Company: 'કંપની',
    'Get in touch': 'સંપર્ક કરો',
    'All rights reserved.': 'બધા હકો સુરક્ષિત.',
  },
  kn: {
    'Main navigation': 'ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್',
    'Open navigation menu': 'ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ತೆರೆಯಿರಿ',
    'Close navigation menu': 'ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ಮುಚ್ಚಿರಿ',
    Rides: 'ರೈಡ್‌ಗಳು',
    Delivery: 'ಡೆಲಿವರಿ',
    Drive: 'ಚಾಲನೆ ಮಾಡಿ',
    Business: 'ವ್ಯವಹಾರ',
    More: 'ಇನ್ನಷ್ಟು',
    Safety: 'ಸುರಕ್ಷತೆ',
    'About us': 'ನಮ್ಮ ಬಗ್ಗೆ',
    'Partner with us': 'ನಮ್ಮ ಪಾಲುದಾರರಾಗಿ',
    Blog: 'ಬ್ಲಾಗ್',
    Careers: 'ಉದ್ಯೋಗಾವಕಾಶಗಳು',
    Contact: 'ಸಂಪರ್ಕಿಸಿ',
    'Log in': 'ಲಾಗಿನ್',
    Register: 'ನೋಂದಾಯಿಸಿ',
    'Sign up': 'ಸೈನ್ ಅಪ್ ಮಾಡಿ',
    Language: 'ಭಾಷೆ',
    'Choose your preferred language': 'ನಿಮ್ಮ ಮೆಚ್ಚಿನ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    'Searching locations...': 'ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
    'No locations found.': 'ಯಾವುದೇ ಸ್ಥಳ ಕಂಡುಬಂದಿಲ್ಲ.',
    'Location search failed. Check your connection and try again.':
      'ಸ್ಥಳ ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'ಮುಂದುವರಿಸಲು ಸಲಹೆಗಳಿಂದ ಪಿಕಪ್ ಮತ್ತು ಗಮ್ಯಸ್ಥಾನ ಆಯ್ಕೆಮಾಡಿ.',
    Explore: 'ಅನ್ವೇಷಿಸಿ',
    Home: 'ಮುಖಪುಟ',
    'All services': 'ಎಲ್ಲಾ ಸೇವೆಗಳು',
    'Drive with Goodway': 'Goodway ಜೊತೆಗೆ ಚಾಲನೆ ಮಾಡಿ',
    'For business': 'ವ್ಯವಹಾರಕ್ಕಾಗಿ',
    'Our rides': 'ನಮ್ಮ ರೈಡ್‌ಗಳು',
    'More ways to go': 'ಪ್ರಯಾಣಿಸಲು ಇನ್ನಷ್ಟು ಮಾರ್ಗಗಳು',
    'Our values': 'ನಮ್ಮ ಮೌಲ್ಯಗಳು',
    'Ride safety': 'ರೈಡ್ ಸುರಕ್ಷತೆ',
    Company: 'ಕಂಪನಿ',
    'Get in touch': 'ಸಂಪರ್ಕಿಸಿ',
    'All rights reserved.': 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
  },
  ml: {
    'Main navigation': 'പ്രധാന നാവിഗേഷൻ',
    'Open navigation menu': 'നാവിഗേഷൻ മെനു തുറക്കുക',
    'Close navigation menu': 'നാവിഗേഷൻ മെനു അടയ്ക്കുക',
    Rides: 'റൈഡുകൾ',
    Delivery: 'ഡെലിവറി',
    Drive: 'ഡ്രൈവ് ചെയ്യുക',
    Business: 'ബിസിനസ്',
    More: 'കൂടുതൽ',
    Safety: 'സുരക്ഷ',
    'About us': 'ഞങ്ങളെക്കുറിച്ച്',
    'Partner with us': 'ഞങ്ങളോടൊപ്പം പങ്കാളിയാകൂ',
    Blog: 'ബ്ലോഗ്',
    Careers: 'കരിയർ',
    Contact: 'ബന്ധപ്പെടുക',
    'Log in': 'ലോഗിൻ',
    Register: 'രജിസ്റ്റർ ചെയ്യുക',
    'Sign up': 'സൈൻ അപ്പ് ചെയ്യുക',
    Language: 'ഭാഷ',
    'Choose your preferred language': 'നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷ തിരഞ്ഞെടുക്കുക',
    'Searching locations...': 'സ്ഥലങ്ങൾ തിരയുന്നു...',
    'No locations found.': 'സ്ഥലങ്ങളൊന്നും കണ്ടെത്തിയില്ല.',
    'Location search failed. Check your connection and try again.':
      'സ്ഥലം തിരയാനായില്ല. കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'തുടരാൻ നിർദ്ദേശങ്ങളിൽ നിന്ന് പിക്കപ്പും ലക്ഷ്യസ്ഥാനവും തിരഞ്ഞെടുക്കുക.',
    Explore: 'പര്യവേക്ഷണം ചെയ്യുക',
    Home: 'ഹോം',
    'All services': 'എല്ലാ സേവനങ്ങളും',
    'Drive with Goodway': 'Goodway-നൊപ്പം ഡ്രൈവ് ചെയ്യുക',
    'For business': 'ബിസിനസിനായി',
    'Our rides': 'ഞങ്ങളുടെ റൈഡുകൾ',
    'More ways to go': 'യാത്ര ചെയ്യാൻ കൂടുതൽ വഴികൾ',
    'Our values': 'ഞങ്ങളുടെ മൂല്യങ്ങൾ',
    'Ride safety': 'യാത്രാ സുരക്ഷ',
    Company: 'കമ്പനി',
    'Get in touch': 'ബന്ധപ്പെടുക',
    'All rights reserved.': 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
  },
  mr: {
    'Main navigation': 'मुख्य नेव्हिगेशन',
    'Open navigation menu': 'नेव्हिगेशन मेनू उघडा',
    'Close navigation menu': 'नेव्हिगेशन मेनू बंद करा',
    Rides: 'राइड्स',
    Delivery: 'डिलिव्हरी',
    Drive: 'ड्राइव्ह करा',
    Business: 'व्यवसाय',
    More: 'अधिक',
    Safety: 'सुरक्षितता',
    'About us': 'आमच्याबद्दल',
    'Partner with us': 'आमचे भागीदार व्हा',
    Blog: 'ब्लॉग',
    Careers: 'करिअर',
    Contact: 'संपर्क',
    'Log in': 'लॉग इन',
    Register: 'नोंदणी करा',
    'Sign up': 'साइन अप करा',
    Language: 'भाषा',
    'Choose your preferred language': 'तुमची पसंतीची भाषा निवडा',
    'Searching locations...': 'ठिकाणे शोधत आहे...',
    'No locations found.': 'कोणतेही ठिकाण सापडले नाही.',
    'Location search failed. Check your connection and try again.':
      'ठिकाण शोधता आले नाही. तुमचे कनेक्शन तपासून पुन्हा प्रयत्न करा.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'पुढे जाण्यासाठी सूचनांमधून पिकअप आणि गंतव्य निवडा.',
    Explore: 'पहा',
    Home: 'मुख्यपृष्ठ',
    'All services': 'सर्व सेवा',
    'Drive with Goodway': 'Goodway सोबत ड्राइव्ह करा',
    'For business': 'व्यवसायासाठी',
    'Our rides': 'आमच्या राइड्स',
    'More ways to go': 'प्रवासाचे आणखी मार्ग',
    'Our values': 'आमची मूल्ये',
    'Ride safety': 'राइड सुरक्षितता',
    Company: 'कंपनी',
    'Get in touch': 'संपर्क साधा',
    'All rights reserved.': 'सर्व हक्क राखीव.',
  },
  pa: {
    'Main navigation': 'ਮੁੱਖ ਨੈਵੀਗੇਸ਼ਨ',
    'Open navigation menu': 'ਨੈਵੀਗੇਸ਼ਨ ਮੀਨੂ ਖੋਲ੍ਹੋ',
    'Close navigation menu': 'ਨੈਵੀਗੇਸ਼ਨ ਮੀਨੂ ਬੰਦ ਕਰੋ',
    Rides: 'ਰਾਈਡਾਂ',
    Delivery: 'ਡਿਲਿਵਰੀ',
    Drive: 'ਡਰਾਈਵ ਕਰੋ',
    Business: 'ਕਾਰੋਬਾਰ',
    More: 'ਹੋਰ',
    Safety: 'ਸੁਰੱਖਿਆ',
    'About us': 'ਸਾਡੇ ਬਾਰੇ',
    'Partner with us': 'ਸਾਡੇ ਸਾਥੀ ਬਣੋ',
    Blog: 'ਬਲੌਗ',
    Careers: 'ਕਰੀਅਰ',
    Contact: 'ਸੰਪਰਕ',
    'Log in': 'ਲੌਗ ਇਨ',
    Register: 'ਰਜਿਸਟਰ ਕਰੋ',
    'Sign up': 'ਸਾਈਨ ਅੱਪ ਕਰੋ',
    Language: 'ਭਾਸ਼ਾ',
    'Choose your preferred language': 'ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ',
    'Searching locations...': 'ਟਿਕਾਣੇ ਖੋਜੇ ਜਾ ਰਹੇ ਹਨ...',
    'No locations found.': 'ਕੋਈ ਟਿਕਾਣਾ ਨਹੀਂ ਮਿਲਿਆ।',
    'Location search failed. Check your connection and try again.':
      'ਟਿਕਾਣਾ ਖੋਜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਆਪਣਾ ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'ਜਾਰੀ ਰੱਖਣ ਲਈ ਸੁਝਾਵਾਂ ਵਿੱਚੋਂ ਪਿਕਅੱਪ ਅਤੇ ਮੰਜ਼ਿਲ ਚੁਣੋ।',
    Explore: 'ਵੇਖੋ',
    Home: 'ਮੁੱਖ ਪੰਨਾ',
    'All services': 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ',
    'Drive with Goodway': 'Goodway ਨਾਲ ਡਰਾਈਵ ਕਰੋ',
    'For business': 'ਕਾਰੋਬਾਰ ਲਈ',
    'Our rides': 'ਸਾਡੀਆਂ ਰਾਈਡਾਂ',
    'More ways to go': 'ਸਫ਼ਰ ਕਰਨ ਦੇ ਹੋਰ ਤਰੀਕੇ',
    'Our values': 'ਸਾਡੇ ਮੁੱਲ',
    'Ride safety': 'ਰਾਈਡ ਸੁਰੱਖਿਆ',
    Company: 'ਕੰਪਨੀ',
    'Get in touch': 'ਸੰਪਰਕ ਕਰੋ',
    'All rights reserved.': 'ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।',
  },
  ta: {
    'Main navigation': 'முதன்மை வழிசெலுத்தல்',
    'Open navigation menu': 'வழிசெலுத்தல் பட்டியைத் திறக்கவும்',
    'Close navigation menu': 'வழிசெலுத்தல் பட்டியை மூடவும்',
    Rides: 'சவாரிகள்',
    Delivery: 'டெலிவரி',
    Drive: 'ஓட்டுங்கள்',
    Business: 'வணிகம்',
    More: 'மேலும்',
    Safety: 'பாதுகாப்பு',
    'About us': 'எங்களைப் பற்றி',
    'Partner with us': 'எங்கள் கூட்டாளராகுங்கள்',
    Blog: 'வலைப்பதிவு',
    Careers: 'வேலைவாய்ப்புகள்',
    Contact: 'தொடர்பு',
    'Log in': 'உள்நுழைக',
    Register: 'பதிவு செய்க',
    'Sign up': 'பதிவு செய்யவும்',
    Language: 'மொழி',
    'Choose your preferred language': 'விரும்பிய மொழியைத் தேர்ந்தெடுக்கவும்',
    'Searching locations...': 'இடங்கள் தேடப்படுகின்றன...',
    'No locations found.': 'இடங்கள் எதுவும் கிடைக்கவில்லை.',
    'Location search failed. Check your connection and try again.':
      'இடத்தைத் தேட முடியவில்லை. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'தொடர, பரிந்துரைகளிலிருந்து பிக்அப் மற்றும் சேருமிடத்தைத் தேர்ந்தெடுக்கவும்.',
    Explore: 'ஆராயுங்கள்',
    Home: 'முகப்பு',
    'All services': 'அனைத்து சேவைகளும்',
    'Drive with Goodway': 'Goodway உடன் ஓட்டுங்கள்',
    'For business': 'வணிகத்திற்காக',
    'Our rides': 'எங்கள் சவாரிகள்',
    'More ways to go': 'பயணிக்க மேலும் வழிகள்',
    'Our values': 'எங்கள் மதிப்புகள்',
    'Ride safety': 'சவாரி பாதுகாப்பு',
    Company: 'நிறுவனம்',
    'Get in touch': 'தொடர்பு கொள்ளுங்கள்',
    'All rights reserved.': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
  te: {
    'Main navigation': 'ప్రధాన నావిగేషన్',
    'Open navigation menu': 'నావిగేషన్ మెనుని తెరవండి',
    'Close navigation menu': 'నావిగేషన్ మెనుని మూసివేయండి',
    Rides: 'రైడ్‌లు',
    Delivery: 'డెలివరీ',
    Drive: 'డ్రైవ్ చేయండి',
    Business: 'వ్యాపారం',
    More: 'మరిన్ని',
    Safety: 'భద్రత',
    'About us': 'మా గురించి',
    'Partner with us': 'మాతో భాగస్వామి అవ్వండి',
    Blog: 'బ్లాగ్',
    Careers: 'కెరీర్‌లు',
    Contact: 'సంప్రదించండి',
    'Log in': 'లాగిన్',
    Register: 'నమోదు చేసుకోండి',
    'Sign up': 'సైన్ అప్ చేయండి',
    Language: 'భాష',
    'Choose your preferred language': 'మీకు నచ్చిన భాషను ఎంచుకోండి',
    'Searching locations...': 'స్థానాల కోసం వెతుకుతున్నాం...',
    'No locations found.': 'స్థానాలు ఏవీ కనుగొనబడలేదు.',
    'Location search failed. Check your connection and try again.':
      'స్థానాన్ని వెతకలేకపోయాం. మీ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'కొనసాగించడానికి సూచనల నుండి పికప్ మరియు గమ్యస్థానాన్ని ఎంచుకోండి.',
    Explore: 'చూడండి',
    Home: 'హోమ్',
    'All services': 'అన్ని సేవలు',
    'Drive with Goodway': 'Goodwayతో డ్రైవ్ చేయండి',
    'For business': 'వ్యాపారం కోసం',
    'Our rides': 'మా రైడ్‌లు',
    'More ways to go': 'ప్రయాణించడానికి మరిన్ని మార్గాలు',
    'Our values': 'మా విలువలు',
    'Ride safety': 'రైడ్ భద్రత',
    Company: 'కంపెనీ',
    'Get in touch': 'సంప్రదించండి',
    'All rights reserved.': 'అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
  },
  ur: {
    'Main navigation': 'مرکزی نیویگیشن',
    'Open navigation menu': 'نیویگیشن مینو کھولیں',
    'Close navigation menu': 'نیویگیشن مینو بند کریں',
    Rides: 'سواریاں',
    Delivery: 'ڈیلیوری',
    Drive: 'ڈرائیو کریں',
    Business: 'کاروبار',
    More: 'مزید',
    Safety: 'حفاظت',
    'About us': 'ہمارے بارے میں',
    'Partner with us': 'ہمارے شراکت دار بنیں',
    Blog: 'بلاگ',
    Careers: 'ملازمتیں',
    Contact: 'رابطہ',
    'Log in': 'لاگ اِن',
    Register: 'رجسٹر کریں',
    'Sign up': 'سائن اپ کریں',
    Language: 'زبان',
    'Choose your preferred language': 'اپنی پسندیدہ زبان منتخب کریں',
    'Searching locations...': 'مقامات تلاش کیے جا رہے ہیں...',
    'No locations found.': 'کوئی مقام نہیں ملا۔',
    'Location search failed. Check your connection and try again.':
      'مقام تلاش نہیں ہو سکا۔ اپنا کنکشن چیک کر کے دوبارہ کوشش کریں۔',
    'Select pickup and drop-off locations from the suggestions to continue.':
      'جاری رکھنے کے لیے تجاویز سے پک اپ اور منزل منتخب کریں۔',
    Explore: 'دیکھیں',
    Home: 'ہوم',
    'All services': 'تمام سروسز',
    'Drive with Goodway': 'Goodway کے ساتھ ڈرائیو کریں',
    'For business': 'کاروبار کے لیے',
    'Our rides': 'ہماری سواریاں',
    'More ways to go': 'سفر کے مزید طریقے',
    'Our values': 'ہماری اقدار',
    'Ride safety': 'سواری کی حفاظت',
    Company: 'کمپنی',
    'Get in touch': 'رابطہ کریں',
    'All rights reserved.': 'جملہ حقوق محفوظ ہیں۔',
  },
}

type LocaleContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (text: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function isLanguage(value: string | null): value is Language {
  return languages.some((language) => language.code === value)
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [loadedTranslations, setLoadedTranslations] = useState<{
    language: AdditionalLanguage
    translations: Record<string, string>
  } | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('goodway-language')

    window.localStorage.removeItem('goodway-country')
    if (isLanguage(savedLanguage)) {
      setLanguage(savedLanguage)
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (language === 'en' || language === 'hi') return

    let active = true
    void translationLoaders[language]()
      .then(({ default: translations }) => {
        if (active) setLoadedTranslations({ language, translations })
      })
      .catch((error: unknown) => {
        console.error(`Unable to load ${language} translations`, error)
      })

    return () => {
      active = false
    }
  }, [language])

  useEffect(() => {
    if (!ready) return

    window.localStorage.setItem('goodway-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr'
  }, [language, ready])

  function t(text: string) {
    if (language === 'en') return text
    if (language === 'hi') return hindi[text] ?? text
    return (
      sharedTranslations[language]?.[text] ??
      (loadedTranslations?.language === language
        ? loadedTranslations.translations[text]
        : undefined) ??
      text
    )
  }

  return (
    <LocaleContext.Provider
      value={{ language, setLanguage, t }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useI18n() {
  const locale = useContext(LocaleContext)
  if (!locale) throw new Error('useI18n must be used inside LocaleProvider.')
  return locale
}
