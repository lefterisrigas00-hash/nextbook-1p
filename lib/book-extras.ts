import type { Book } from './books'
import type { Language } from './nextbook'

const summaries: Record<string, [string, string]> = {
  'dune': ['Στον ερημικό πλανήτη Αρράκις, ο νεαρός Πολ Ατρείδης παρασύρεται σε έναν πόλεμο για την πιο πολύτιμη ουσία του σύμπαντος και μια μοίρα μεγαλύτερη από τον ίδιο.', ''],
  'midnight-library': ['Ανάμεσα στη ζωή και τον θάνατο βρίσκεται μια βιβλιοθήκη όπου κάθε βιβλίο ανοίγει μια διαφορετική ζωή που θα μπορούσε να είχε ζήσει η Νόρα.', ''],
  'the-hobbit': ['Ο Μπίλμπο Μπάγκινς αφήνει την ήσυχη ζωή του και ακολουθεί τον Γκάνταλφ και μια συντροφιά νάνων σε μια αναζήτηση θησαυρού που φυλά ένας δράκος.', ''],
  'name-of-the-wind': ['Ο Κβόουθ, ένας θρυλικός άνδρας που ζει ως πανδοχέας, αφηγείται την ιστορία της ζωής του, από τα παιδικά του χρόνια έως την εκπαίδευσή του στη μαγεία.', ''],
  'fellowship': ['Ο Φρόντο κληρονομεί ένα δαχτυλίδι με τρομερή δύναμη και ξεκινά με οκτώ συντρόφους ένα επικίνδυνο ταξίδι για να το καταστρέψει.', ''],
  'game-of-thrones': ['Αρχοντικές οικογένειες διεκδικούν τον Σιδερένιο Θρόνο του Γουέστερος, ενώ μια αρχαία απειλή ξυπνά πέρα από το Τείχος.', ''],
  'mistborn': ['Σε έναν κόσμο όπου πέφτει στάχτη, μια νεαρή κλέφτρα ανακαλύπτει σπάνιες δυνάμεις και συμμετέχει σε μια τολμηρή απόπειρα ανατροπής ενός αθάνατου αυτοκράτορα.', ''],
  'zorba': ['Ένας συγκρατημένος διανοούμενος γνωρίζει στην Κρήτη τον πληθωρικό Αλέξη Ζορμπά και ανακαλύπτει έναν διαφορετικό τρόπο να ζει.', ''],
  'shadow-of-the-wind': ['Στη μεταπολεμική Βαρκελώνη, ένα αγόρι ανακαλύπτει ένα μυστηριώδες βιβλίο και ερευνά ποιος καταστρέφει κάθε αντίτυπό του.', ''],
  'atomic-habits': ['Ένας πρακτικός οδηγός για το πώς μικρές αλλαγές στις καθημερινές συνήθειες μπορούν να οδηγήσουν σε σημαντική προσωπική πρόοδο.', ''],
  'circe': ['Η εξόριστη μάγισσα και κόρη του Ήλιου βρίσκει τη φωνή της στο νησί της Αιαίας, συναντώντας θεούς, τέρατα και τον Οδυσσέα.', ''],
  'odyssey': ['Ο Οδυσσέας προσπαθεί να επιστρέψει στην Ιθάκη μετά τον Τρωικό Πόλεμο, αντιμετωπίζοντας θεούς, τέρατα και πειρασμούς.', ''],
  'project-hail-mary': ['Ο Ράιλαντ Γκρέις ξυπνά μόνος σε ένα διαστημόπλοιο χωρίς μνήμη και πρέπει να λύσει ένα επιστημονικό μυστήριο για να σώσει την ανθρωπότητα.', ''],
  'sapiens': ['Μια σύντομη ιστορία του ανθρώπινου είδους, από τη γνωσιακή επανάσταση έως τη σύγχρονη εποχή.', ''],
  'educated': ['Η Τάρα Γουέστοβερ μεγαλώνει απομονωμένη, πηγαίνει στο σχολείο για πρώτη φορά στην εφηβεία και ακολουθεί ένα απρόσμενο εκπαιδευτικό ταξίδι.', ''],
  'alchemist': ['Ο Σαντιάγο, ένας νεαρός βοσκός, ταξιδεύει προς την έρημο αναζητώντας έναν θησαυρό και μαθαίνει να ακούει την καρδιά του.', ''],
  'thinking-fast-slow': ['Ο Ντάνιελ Κάνεμαν εξερευνά δύο συστήματα σκέψης και τον τρόπο με τον οποίο επηρεάζουν τις κρίσεις και τις αποφάσεις μας.', ''],
  '1984': ['Σε ένα ολοκληρωτικό κράτος όπου ο Μεγάλος Αδελφός παρακολουθεί τα πάντα, ο Ουίνστον Σμιθ τολμά να επαναστατήσει.', ''],
  'song-of-achilles': ['Η ιστορία του Αχιλλέα και του Πάτροκλου ξαναδιηγείται μέσα από τον έρωτα, τη δόξα και τη σκιά του Τρωικού Πολέμου.', ''],
  'evelyn-hugo': ['Η θρυλική σταρ του Χόλιγουντ Έβελιν Χιούγκο αφηγείται σε μια δημοσιογράφο την αλήθεια για τη ζωή και τους επτά γάμους της.', ''],
  'crawdads': ['Όταν ένας άνδρας βρίσκεται νεκρός σε μια παραθαλάσσια πόλη, οι υποψίες στρέφονται στην Κάια, μια νεαρή γυναίκα που ζει μόνη στους βάλτους.', ''],
  'megali-himaira': ['Μια νεαρή Γαλλίδα εγκαθίσταται στη Σύρο μετά τον γάμο της με έναν Έλληνα εφοπλιστή, όπου η νοσταλγία και η απομόνωση επηρεάζουν τη μοίρα της.', ''],
  'kaplani': ['Δύο αδελφές σε ένα ελληνικό νησί ζουν την παιδική τους ηλικία μέσα σε ιστορίες και πολιτικές αναταράξεις τη δεκαετία του 1930.', ''],
  'fonissa': ['Σε ένα νησί των Σποράδων, η Φραγκογιαννού συλλογίζεται τις δυσκολίες στη ζωή των γυναικών και οδηγείται σε μια σκοτεινή πορεία.', ''],
  'trito-stefani': ['Δύο γυναίκες αφηγούνται τη ζωή τους και τις οικογενειακές ιστορίες τους με φόντο την Ελλάδα του εικοστού αιώνα.', ''],
  'matomena-homata': ['Ένας νέος από τη Μικρά Ασία αφηγείται τη ζωή στο χωριό του, τον πόλεμο, τον ξεριζωμό και την απώλεια της πατρίδας.', ''],
  'aioliki-gi': ['Ένα παιδί θυμάται την ειρηνική οικογενειακή ζωή στη Μικρά Ασία πριν ο πόλεμος και ο ξεριζωμός τη διακόψουν.', ''],
  'frankenstein': ['Ένας επιστήμονας δίνει ζωή σε ένα πλάσμα και έρχεται αντιμέτωπος με τις συνέπειες της δημιουργίας του.', 'A scientist brings a creature to life and faces the consequences of his creation.'],
  'fahrenheit': ['Σε μια κοινωνία όπου τα βιβλία καίγονται, ένας πυροσβέστης αρχίζει να αμφισβητεί τον ρόλο του.', 'In a society where books are burned, a fireman begins to question his role.'],
  'oz': ['Η Ντόροθι ταξιδεύει στη μαγική χώρα του Οζ αναζητώντας τον δρόμο για το σπίτι της.', 'Dorothy travels through the magical land of Oz in search of a way home.'],
  'magi': ['Ένα ζευγάρι κάνει ξεχωριστές θυσίες για να ανταλλάξει χριστουγεννιάτικα δώρα.', 'A couple makes heartfelt sacrifices to exchange Christmas gifts.'],
  'persuasion': ['Η Αν Έλιοτ συναντά ξανά τον άνδρα του οποίου την πρόταση γάμου είχε κάποτε απορρίψει.', 'Anne Elliot meets again the man whose proposal she once turned down.'],
  'sherlock': ['Ο Σέρλοκ Χολμς ερευνά τον μυστηριώδη θάνατο μιας νεαρής γυναίκας και έναν παράξενο νυχτερινό ήχο.', 'Sherlock Holmes investigates a young woman’s mysterious death and a strange sound in the night.'],
  'hound': ['Ο Χολμς και ο Γουάτσον ερευνούν έναν θάνατο και έναν θρύλο για ένα τρομακτικό κυνηγόσκυλο.', 'Holmes and Watson investigate a death and a legend about a terrifying hound.'],
  'manifesto': ['Ένα πολιτικό κείμενο που εξετάζει την ταξική σύγκρουση και τις κοινωνικές αλλαγές του δέκατου ένατου αιώνα.', 'A political text examining class conflict and social change in the nineteenth century.'],
  'on-tyranny': ['Είκοσι σύντομα μαθήματα από την ιστορία για την υπεράσπιση της δημοκρατίας.', 'Twenty short lessons from history on defending democracy.'],
  'man-thinketh': ['Ένας σύντομος στοχασμός για τη σχέση των σκέψεων με τον χαρακτήρα και τη ζωή.', 'A short reflection on the relationship between thought, character and life.'],
  'four-agreements': ['Τέσσερις αρχές προσωπικής ανάπτυξης εμπνευσμένες από την παράδοση των Τολτέκων.', 'Four principles of personal growth inspired by Toltec tradition.'],
  'raven': ['Ένας θλιμμένος αφηγητής δέχεται την επίσκεψη ενός μυστηριώδους κορακιού σε μια χειμωνιάτικη νύχτα.', 'A grieving narrator is visited by a mysterious raven on a winter night.'],
  'turn-of-screw': ['Μια γκουβερνάντα σε μια απομονωμένη έπαυλη πιστεύει ότι τα παιδιά που φροντίζει απειλούνται από φαντάσματα.', 'A governess at an isolated estate believes the children in her care are threatened by ghosts.'],
  'dracula': ['Ο κόμης Δράκουλας εγκαταλείπει την Τρανσυλβανία και μια ομάδα ανθρώπων προσπαθεί να σταματήσει την απειλή του.', 'Count Dracula leaves Transylvania, and a group of people sets out to stop his threat.'],
  'metamorphosis': ['Ο Γκρέγκορ Σάμσα ξυπνά ένα πρωί μεταμορφωμένος σε έντομο, ανατρέποντας τη ζωή της οικογένειάς του.', 'Gregor Samsa wakes one morning transformed into an insect, upending his family’s life.'],
  'time-machine': ['Ένας εφευρέτης ταξιδεύει στο μακρινό μέλλον και ανακαλύπτει μια παράξενη ανθρωπότητα.', 'An inventor travels to the distant future and discovers a strange humanity.'],
  'christmas-carol': ['Τρία πνεύματα επισκέπτονται τον τσιγκούνη Σκρουτζ και του δείχνουν το παρελθόν, το παρόν και το μέλλον.', 'Three spirits visit miserly Scrooge and show him the past, present and future.'],
  'pride-prejudice': ['Η Ελίζαμπεθ Μπένετ και ο κύριος Ντάρσι ξεπερνούν τις πρώτες τους εντυπώσεις σε μια ιστορία αγάπης και κοινωνικών προσδοκιών.', 'Elizabeth Bennet and Mr Darcy confront first impressions in a story of love and social expectations.'],
  'little-prince': ['Ένας πιλότος συναντά έναν μικρό πρίγκιπα που μοιράζεται ιστορίες από τα ταξίδια του ανάμεσα στα αστέρια.', 'A pilot meets a little prince who shares stories of his journeys among the stars.'],
}
export function synopsis(book: Book, language: Language) { const pair = summaries[book.id]; return language === 'el' ? pair?.[0] || book.description : pair?.[1] || book.description }

export const sampleReviews = [
  { id: 'sample-1', username: 'Μαρία', rating: 5, date: '2025-10-12', el: 'Μια ιστορία που αξίζει να ανακαλύψεις.', en: 'A story worth discovering.' },
  { id: 'sample-2', username: 'Alex', rating: 4, date: '2025-09-24', el: 'Μια ενδιαφέρουσα επιλογή για την επόμενη ανάγνωση.', en: 'An interesting choice for your next read.' },
]
export const providers = [
  { category: 'physical', names: ['Public', 'Πολιτεία', 'Ιανός', 'Skroutz'] },
  { category: 'ebook', names: ['Kindle', 'Apple Books', 'Google Play Books', 'Kobo'] },
  { category: 'audio', names: ['Audible', 'Storytel', 'Bookvoice'] },
] as const
export function providerSearch(name: string, book: Book) { return `https://www.google.com/search?${new URLSearchParams({ q: `${name} ${book.title} ${book.author}` })}` }
