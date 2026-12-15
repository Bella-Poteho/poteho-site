# -*- coding: utf-8 -*-
"""One-off content rewrite for the 60 blog posts that had templated FAQ
answers and truncated excerpts.

For each slug: a clean 140-158 char excerpt (no trailing ellipsis) and three
FAQ answers rewritten around that article's own product/topic. Questions are
left as-is because they already carry the product keyword.

Run: python scripts/rewrite_blog60.py   (from the site root)
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Pull in the hand-trimmed excerpt strings and override D's excerpts.
import sys as _sys
_sys.path.insert(0, str(Path(__file__).resolve().parent))
from excerpt_patch import EXCERPTS as _EXCERPTS

# slug -> (excerpt, [answer for Q1 "what to look for", Q2 "is it right", Q3 "care"])
D = {}

# ===================== Apparel =====================
D['designer-dog-clothes'] = (
 "A designer label buys styling more often than a better fit. Check chest measurement, leg openings, strap placement and how the hem moves when the dog runs — a well-cut everyday jacket often outperforms a famous name designed for a photograph.",
 ["Compare chest measurement, leg openings, strap placement and how the hem behaves when he runs. A well-cut everyday jacket matters more than the label, so judge the cut on the dog rather than on the photograph.",
  "It suits a dog who needs a layer and tolerates fabric. Watch his first few minutes — freezing or trying to shrug out means the fit is wrong, not the dog. Start with short, calm sessions before a full day.",
  "Wash rarely and never with fabric softener, which ruins water-repellent finishes. Hang fully dry before storing and check straps and stitching every few weeks, since those fail before the fabric does."])
D['diamond-naturals-skin-and-coat'] = (
 "Skin and coat formulas usually point to food and supplements, which is the right place to start for coat condition. A jacket only protects the coat you already have from rain, wind and mud. Dull or thinning fur deserves a vet visit, not a different layer.",
 ["Separate the two questions: a jacket protects existing fur from weather, while coat condition starts with diet and health. For persistent scratching or flaking, see a vet before shopping for outerwear.",
  "Outerwear is right if your healthy-coated dog gets soaked on walks. If the coat is dull, thinning or itchy, clothing will not help — that needs diagnosis, not a warmer layer.",
  "Rinse off mud, wash only once or twice a season and skip fabric softener. Dry fully off direct heat before storing, and check the water-repellent finish after a season of use."])
D['dog-christmas-sweater'] = (
 "Novelty sweaters are fun for one photograph and then need to be wearable. Check the same things you would in January: no tight neck, no rubbing at the armpits, nothing that catches a collar. A comfortable dog makes a much better photo.",
 ["Check for a loose neck, no rubbing at the armpits and nothing that catches the collar. A festive design is the point, but the same practical fit checks apply as to any everyday jumper.",
  "It suits a dog who happily tolerates a jumper for an evening. If she freezes, drops flat or paws at it, take it off — a forced costume makes a worse photo than no costume.",
  "Hand wash cold and dry flat; novelty trims and embellishments often cannot take a hot dryer. Check seams and any glued decorations before each wear, and store flat to keep the shape."])
D['dog-clothing'] = (
 "A coat that looks good on a hanger is not always one a dog tolerates for an hour. Most clothing failures are fit failures in disguise — a strap across the throat, a leg opening that rubs, a hem that rides up when they run. Check how the fabric meets the body and moves.",
 ["Look at where the fabric meets the body and how it moves when he walks. A strap across the throat, a rubbing leg opening or a hem that rides up will ruin a coat that looked perfect on the hanger.",
  "It suits a dog who moves normally in it. Do a short trial and watch for freezing, shrugging or stopping — those mean a fit problem. Breed and coat thickness matter more than the calendar.",
  "Wash rarely, hang fully dry and check the load points — straps, clips and stitching — every few weeks. Store clean and dry, and retire it early if fraying starts to affect the fit."])
D['dog-coat'] = (
 "The rain is not the problem — it is the twenty minutes after, when your dog is wet, the wind picks up and you are walking home with a dog who has suddenly decided they are done. A good coat is less about staying dry in the downpour and more about staying comfortable on the way back.",
 ["Look for coverage of the back and belly, a secure chest strap and a lining that holds warmth when wet. The walk home matters more than a dramatic waterproof rating on the label.",
  "It suits a dog who slows down and lifts a paw after a wet walk. A thick-coated breed in mild weather may not need one — watch his behaviour after rain rather than the thermometer.",
  "Wipe off mud after each walk and wash only once or twice a season, as frequent washing wears out the water-repellent treatment. Never use fabric softener and hang fully dry before storing."])
D['dog-coats-for-winter'] = (
 "A winter coat gets filthy with mud, road salt and grime, and how you care for it decides whether it lasts one season or three. Wipe it down after a walk and wash rarely — once or twice a season is enough. Never use fabric softener, and hang it fully dry before storing.",
 ["Choose a coat you can wipe clean quickly, with a water-repellent finish and straps that survive cold fingers. Road salt is hard on stitching, so check the seams and hardware before you buy.",
  "It suits a dog who is out in mud and road salt all winter. A little routine in November saves buying again in January — if you will not wipe it down after walks, even a good coat will not last.",
  "Wipe down after walks and wash only once or twice a season. Never use fabric softener, and hang fully dry before storing; check the repel finish and stitching as the season goes on."])
D['dog-jacket'] = (
 "A good dog jacket is decided by unglamorous things: a chest strap you can fasten one-handed, a buckle large enough for cold fingers, and a harness opening so you are not forcing fabric over a clipped lead. The decorative badge on the back is the one you never think about again.",
 ["Prioritise a one-handed chest strap, a buckle big enough for cold fingers and a harness opening that works over a clipped lead. These are the features you use every winter morning.",
  "It suits a dog who needs warmth and will stand still for a quick fastening. Watch the first few wears for rubbing at the shoulders; a jacket that fights the harness is the wrong shape.",
  "Wipe clean between washes, wash rarely with no softener and dry fully before storing. Check the buckle and chest strap every few weeks, since those see the most use in cold weather."])
D['dog-jumpers'] = (
 "People worry about what a jumper is made from and far less about whether it fits. For most dogs the fibre matters less than the cut: a neckline that is not too tight, leg openings that allow a stride and a length that covers the body without trailing.",
 ["Focus on the cut rather than the fibre content: a comfortable neckline, leg openings that allow a stride and a length that covers without trailing. A simple well-cut knit beats a technical one that rides up.",
  "It suits most dogs if the cut is right. If it rides up or leaves the shoulders bare, the size or shape is wrong. Choose on movement and coverage, not on how impressive the fabric sounds.",
  "Hand wash cool and dry flat to keep the shape; knit stretches when hung wet. Check the neckline and cuffs for slack after a few wears, and store folded rather than on a hanger."])
D['dog-raincoat'] = (
 "The outer fabric of a raincoat tells only half the story. Sewn seams create thousands of tiny holes, and a coat with unsealed seams will let water through at the stitching even if the shell is excellent. If your dog lies down on wet ground, that is where the leak appears.",
 ["Look past the water-shedding shell and ask how the seams are handled. Unsealed stitching leaks when a dog lies on wet ground, so sealed seams matter more than a glossy outer fabric.",
  "It suits a dog who walks in rain and lies down on wet ground. If your dog never lies down and the rain is light, a simpler shower-proof layer may be all you need.",
  "Rinse off grit, wash rarely with no softener and re-proof the finish when water stops beading. Check the sealed seams each season, as the tape can lift after repeated washing."])
D['dog-sweaters'] = (
 "A sweater that creeps toward the neck is the most common complaint, and it is almost always a sizing problem rather than a design fault. Measure the chest at its widest point, not the length alone, and make sure you can fit two fingers under the fabric.",
 ["Measure the chest at its widest point and check you can fit two fingers under the fabric. A sweater that sits still beats one that is slightly warmer but bunches behind the shoulders on every walk.",
  "It suits a dog whose chest measurement fits a real size chart. If it rides up toward the neck, go up a size or change cut — that is a fit issue, not a difficult animal.",
  "Hand wash cool and dry flat, since heat and hanging distort knit. Recheck the chest band after a few wears and store folded to keep the shape through the season."])
D['dog-winter-apparel'] = (
 "Dog winter apparel is not about human ideas of warmth. A husky in a mild winter is miserable in a jacket; a whippet in the same temperature is shivering. Breed, coat thickness, age and size decide the answer far more than the calendar — watch your dog's behaviour on a walk.",
 ["Decide on breed, coat thickness, age and size, not the calendar date. A husky may overheat in a mild winter while a whippet shivers at the same temperature, so match the layer to the dog.",
  "It suits a dog who shows cold — slowing, lifting paws or hanging back. A thick-coated dog in mild weather may need nothing; watch behaviour on the walk rather than the number on a thermometer.",
  "Wipe clean between wears, wash rarely and dry fully before storing. Check straps and stitching through the season, and make sure any waterproof finish still beads before the cold sets in."])
D['nutrolin-skin-and-coat'] = (
 "Skin and coat supplements are a separate question from clothing. A warm layer protects a dog from cold and wet; it does not change the condition of the skin underneath. Persistent scratching, flaking or hair loss deserves a vet visit, not a different jacket.",
 ["Keep the two questions apart: a jacket manages temperature and wet, while coat condition comes from diet and health. For scratching, flaking or hair loss, get a diagnosis rather than shopping for outerwear.",
  "Outerwear is right if a healthy-coated dog gets cold or soaked. If the underlying skin is the problem, no layer fixes it — that needs veterinary advice first.",
  "Wipe off mud and wash rarely with no fabric softener. Dry fully off direct heat and check the water-repellent finish each season, since that wears out with frequent washing."])
D['pawfy-skin-and-coat'] = (
 "Searches around skin and coat products often mix supplements, shampoos and clothing together. A jacket protects the coat from weather; it does not treat a skin condition. If your dog is scratching, losing hair or has flaky skin, that needs a vet's attention rather than a better layer.",
 ["Separate supplements, shampoos and clothing — they solve different problems. A jacket protects existing fur from weather; a skin condition needs veterinary attention, not a better layer.",
  "Use clothing for temperature and wet only. If your dog is scratching, losing hair or flaking, treat that as a separate health question and see a vet before buying more garments.",
  "Wipe clean after walks, wash rarely and skip fabric softener. Hang fully dry before storing and check straps and stitching periodically, which wear out faster than the outer fabric."])
D['thunder-jacket-for-dogs'] = (
 "Some dogs calm down in a snug wrap during thunderstorms or fireworks, and some do not. The idea is that steady gentle pressure has a soothing effect, like swaddling. It is worth trying as one part of a plan that includes a quiet space and, for severe noise fear, veterinary advice.",
 ["Look for even, gentle pressure without constriction, plus a design you can put on quickly when a storm starts. It is one tool alongside a quiet space, not a stand-alone cure for noise fear.",
  "It is worth trying if your dog settles under firm contact. Never leave a tightly fitted wrap on an unsupervised dog, and for severe noise fear get veterinary advice as well.",
  "Hand wash gently and dry fully before storing, since damp fabric loses its shape and smell. Check the fastenings and elasticity each time — a wrap that stretches loose stops applying even pressure."])

# ===================== Carriers =====================
D['cat-backpack'] = (
 "Clear-window backpacks photograph beautifully, which is exactly why people buy the wrong one. A window is only useful if the cat can see out while staying calm, and if the panels do not turn the bag into a greenhouse on a warm day.",
 ["Check ventilation and whether the clear panel traps heat — a window is only useful if the cat stays calm and the bag does not become a greenhouse. Look for sturdy padding and a secure zip.",
  "It suits a calm cat who enjoys viewing from a carrier. A nervous cat may find the exposed window stressful; let her explore it at home first and watch her body language on a short trial.",
  "Wipe the panels clean and air the bag fully before storing. Check zip teeth and strap stitching regularly, since a failed zip on a backpack is a real escape risk."])
D['cat-carrier'] = (
 "Cats remember the carrier. If the only time it appears is the moment before a car ride to the vet, you will spend the next five years wrestling a cat into a bag that has become a symbol of dread. Changing that association is more useful than buying a bigger carrier.",
 ["Choose a carrier that opens easily, has a secure latch and enough room for your cat to turn around. A door you can open one-handed matters more than extra size when you are loading a cat.",
  "It suits any cat once the association changes. Leave it out as furniture with a blanket inside, and reward calm entry — a bigger carrier will not fix a cat who only sees it before the vet.",
  "Wash the removable pad and air the shell fully before storing. Check the door latch and handle stitching every few weeks, since those carry all the load when a cat decides to resist."])
D['cat-crate'] = (
 "A traditional cat crate and a soft-sided carrier solve different problems. A crate is solid, easy to clean and reassuring for a cat who likes defined boundaries. A soft carrier is lighter, quieter to set down and far easier to store.",
 ["Decide on the cat's temperament first: a solid crate suits one who likes firm boundaries and is easy to clean, while a soft carrier is lighter, quieter to set down and easier to store.",
  "A crate suits a cat who settles in enclosed spaces and travels by car often. A soft carrier suits shorter trips and homes short on storage — match the structure to how you travel.",
  "For a crate, wash the tray and check the door clips; for a soft carrier, wash the pad and inspect the seams and zip. Dry fully before storing in either case to prevent odour and mildew."])
D['dog-backpack'] = (
 "A backpack changes where the weight goes. Instead of hanging from one hand, your dog rides on your back with the load spread across two shoulders — a completely different experience on a long walk or a crowded train.",
 ["Look for two broad padded straps, a stable frame and a harness or tether so the dog cannot climb out. Balance matters more than capacity — a lopsided pack is uncomfortable over a long walk.",
  "It suits a small dog who is calm when lifted and a handler who walks or commutes. A dog who panics at height or a strong puller is better off in a hands-free front carrier.",
  "Wipe the shell, wash the pad and dry fully before storing. Check the straps, buckles and load-bearing stitches every few weeks, since those take all the weight on every outing."])
D['dog-backpack-carrier'] = (
 "People use 'dog backpack' and 'backpack carrier' as though they mean the same thing. They do not. One is a bag your dog wears; the other is a bag you wear with your dog inside. Getting that distinction right saves a lot of confused ordering.",
 ["First decide which you need: a dog backpack is worn by the dog to carry loads, while a backpack carrier is worn by you with the dog inside. Measure accordingly and check the weight limit.",
  "A backpack carrier suits a small dog who rides while you walk. If you want the dog to carry their own supplies on a hike, that is a dog backpack — a different product entirely.",
  "Wipe the shell and wash the lining, drying fully before storage. Check straps, zips and the internal tether each trip, since a carrier holding a live animal needs its hardware checked more often than an ordinary bag."])
D['dog-bag'] = (
 "Most dog bags are bought for one specific trip and then used for everything else — the vet, the shops, the train, the quiet afternoon when your dog wants to be near you. It helps to choose for that ordinary use rather than for the one big journey.",
 ["Choose for everyday use, not the single trip: a light bag you can lift one-handed, a secure closure and enough room for a small dog to sit and turn. Comfortable straps matter more than lots of pockets.",
  "It suits a small dog who comes along on errands and settles in a bag. A large or restless dog will be miserable and so will you — match the bag to the dog's size and temperament.",
  "Spot clean the shell and wash the removable base, then air fully before storing. Check the zip and strap anchors regularly, as everyday use wears those out faster than occasional travel."])
D['dog-carrier'] = (
 "Small dogs do not think of themselves as small. One will happily attempt a carrier designed for a cat and then look offended when his ears are squashed. Finding the right carrier is mostly about matching the animal's posture, not just their weight.",
 ["Match the carrier to your dog's posture, not just the weight bracket — check headroom for upright ears, length for a curled or stretched dog, and a base that supports the body rather than sagging.",
  "It suits a small dog who likes to see out and is calm being lifted. Watch for squashed ears, a hunched posture or restlessness — those mean the shape is wrong, not that the dog is being difficult.",
  "Wash the pad and air the shell fully before storing. Check the zip, handle and any shoulder strap stitches every few weeks, since carriers are carried daily and hardware fails before fabric does."])
D['dog-carrier-bag'] = (
 "The best carrier bag is the one you do not leave in the car. It is easy to buy a beautiful, heavy bag that gets used exactly once because it was awkward to lift with a lead in one hand and a coffee in the other.",
 ["Prioritise a bag you can lift one-handed with a secure top and comfortable straps. A lighter, simpler carrier you actually grab beats a heavy feature-rich one that stays in the boot.",
  "It suits a small dog and an owner who is out and about on foot. If you always drive and rarely walk, a simpler travel crate may serve you better than a bag you have to carry.",
  "Wipe the exterior and wash the removable lining, then dry fully. Check the zip and handle stitching after heavy use, and store it somewhere accessible so it does not end up abandoned in the car."])
D['dog-sling'] = (
 "A sling is not a smaller carrier; it is a different idea. It keeps a small dog against your chest, where they can see over your shoulder and feel your heartbeat, which settles some animals far faster than a bag ever does.",
 ["Look for a wide padded strap, a deep pocket so the dog cannot climb out, and a tether point. The dog should sit against your chest with enough support under the body, not hang from the neck.",
  "It suits a small, calm dog who settles against you and a handler who is on foot. A dog who struggles against being held, or a large dog, is better served by a proper carrier.",
  "Wash the fabric on a gentle cycle and dry fully before storing. Check the shoulder strap and the tether stitching regularly, since all the weight hangs from those two points on every wear."])
D['dog-sling-carrier'] = (
 "As dogs age, their legs often give out before their enthusiasm does. A sling carrier gives you a way to bring an older dog back from the long walk without carrying them in your arms — kinder for the dog and for your back.",
 ["Look for a wide padded shoulder strap, a supportive base under the belly and a secure tether. An older dog needs to be supported fully, not left hanging with the weight on their front legs.",
  "It suits an older or recovering dog who still wants to walk but fades on the way home. Check with your vet that carrying is appropriate for their condition before making it a habit.",
  "Wash the fabric gently and dry fully before storing. Check the strap and stitching each use, since a sling carrying a grown dog puts far more load on those points than a normal pet bag."])
D['dog-travel-bag'] = (
 "A dog travel bag fills up faster than any suitcase. Food, water, leads, a blanket, something for the journey home — before long you are carrying a week's worth of supplies for a two-day trip. Pack for the ordinary days, not the worst case.",
 ["Look for separate compartments for food, water and lead, plus a wipeable lining. Pack for the days you will actually have, not every emergency, so the bag stays light enough to carry.",
  "It suits an owner who travels with a dog regularly. For a single short trip, a small tote with the basics is lighter — a full travel bag earns its keep only if you use it often.",
  "Empty and air the bag after every trip, and wash any food compartment promptly. Check zips and strap anchors before each journey, since a failed zip at a station is a genuine problem."])
D['pet-backpack'] = (
 "A pet backpack feels exciting in week one and forgotten by week three — unless it fits properly. The ones that get abandoned usually fail on comfort, not looks, and the failure is slow enough that people blame themselves rather than the bag.",
 ["Judge fit on the dog and on you: broad padded straps, a stable base and a size that lets the pet sit and turn. Comfort fails slowly, so check headroom and weight distribution before buying.",
  "It suits a calm small pet and a handler who walks or cycles. A heavy or restless animal turns a backpack into a burden — try it on with the pet inside before committing.",
  "Wipe the shell and wash the pad, then dry fully before storing. Check straps, buckles and stitching regularly, since comfort complaints usually trace back to load points that have stretched."])
D['pet-carriers'] = (
 "Most people compare pet carriers by the photo. That works right up until the first long walk, when a bag that looked fine in the catalogue starts swinging against the leg and the shoulder begins to ache. Judge a carrier by how it behaves when you are moving with a pet inside.",
 ["Judge how it carries when you are moving: straps that stay put, a base that does not sag and a secure closure. A bag that looks fine in a catalogue can swing and ache on a real walk.",
  "It suits a pet small enough to carry comfortably and an owner who is on foot. Test it loaded for ten minutes — if your shoulder aches or the bag swings, the design is wrong for you.",
  "Wash the pad and air the shell fully before storage. Check the zip, handles and strap stitching every few weeks; carriers are used daily and the hardware wears before the fabric does."])

# ===================== Fences / leashes =====================
D['best-dog-leash'] = (
 "The best dog leash is not the one with the most features. It is the one you forget about because it never surprises you — the clip never opens, the handle never burns, and the length is always right.",
 ["Prioritise a clip that will not open under load, a handle that does not burn on a sudden pull and a length that suits your walks. Features matter far less than reliability you stop thinking about.",
  "It suits any dog walker, but the right length depends on where you walk — a standard lead for streets, a long line for open space. Watch how it behaves on a real walk before judging it.",
  "Rinse off mud and grit after wet walks and check the clip and stitching every few weeks. A lead you trust daily earns a quick inspection; replace it at the first sign of fraying near the clip."])
D['cat-harness-and-leash'] = (
 "Cats can learn to walk on a lead, but the process asks for more patience than most people expect. The harness is the first hurdle — it feels strange, and a cat's first reaction is usually to lie down flat and refuse to move.",
 ["Start with a harness that adjusts snugly without chafing and a light lead the cat can drag indoors. Fit and comfort come first; a cat who lies flat is reacting to the harness, not being stubborn.",
  "It suits a cat who is curious about the outdoors and patient at your pace. Many cats never take to it, and that is fine — force makes it worse. Let the cat set the timeline.",
  "Check the straps and buckle each time, and wash the harness gently after muddy outings. Dry fully before storing, and inspect the lead clip since a cat can wriggle free of weak hardware."])
D['cat-leash'] = (
 "Yes, some cats can — but it is a different activity from walking a dog. You are not leading your cat somewhere; you are accompanying them while they investigate at their own pace, which often means stopping every thirty seconds.",
 ["Use a light harness rather than a neck lead and a short line that does not snag on bushes. The goal is to accompany a cat, not steer one, so choose gear that lets them stop and sniff freely.",
  "It suits a calm, curious cat in a quiet area. A nervous cat or a busy street is a poor mix. Let her set the pace and keep sessions short while she gets used to the sensation.",
  "Check the harness fit and lead clip before each outing, and wipe off dirt afterwards. Dry wet gear fully before storing and replace any lead showing fraying at the clip or trim."])
D['dog-harness-and-leash-set'] = (
 "A harness changes where a lead pulls from. Instead of loading the neck, it spreads pressure across the chest, which is kinder for a dog who pulls and for a small dog with a delicate throat.",
 ["Check that the harness and lead hardware match, the chest straps adjust evenly and the lead clips on without twisting. A set chosen together avoids a clip that is too heavy for a small dog.",
  "It suits a dog who pulls or has a delicate throat, and a small dog who needs pressure off the neck. For a calm dog who never pulls, a simple collar and lead may be all you need.",
  "Rinse off grit after wet walks and check both the harness straps and the lead clip each week. Wash the harness gently and dry fully, since trapped moisture chafes and wears the padding."])
D['dog-lead'] = (
 "Wet weather ruins leads faster than any walk does. Webbing stays damp, mud grits into the stitching, and a cheap clip starts to stick. By spring you are wondering why a lead that looked fine in October feels unreliable.",
 ["Look for quick-drying webbing, a clip that still opens smoothly when wet and stitching that resists grit. A lead that survives a wet winter is about materials and hardware, not appearance.",
  "It suits a dog walker in a rainy climate. If you only walk in dry weather, a cheaper lead is fine — but in mud and salt, a lead that dries fast is the one you will still trust in spring.",
  "Rinse off mud and salt after wet walks and hang to dry fully, never coiled while damp. Check the clip action and stitching regularly; a stiff clip is the first sign a lead is past its best."])
D['dog-leash'] = (
 "I have a drawer full of leads that seemed fine at the shop. One clipped themselves open. One burned my hand when my dog pulled suddenly. One simply wore through at the clip after a wet winter. A good lead is unglamorous, and it is also the piece of equipment you trust every single day.",
 ["Check the clip strength, a handle that will not burn on a sudden pull and stitching that holds after a wet season. Reliability beats extra features on the piece of kit you use every day.",
  "It suits any dog and any walker — the question is length and hardware, not fashion. Watch for a clip that opens too easily or a handle that slips; those are faults, not quirks.",
  "Rinse off grit and dry fully before storing, never coiled wet. Inspect the clip and stitching every few weeks and replace at the first sign of fraying — this is the one item you cannot afford to fail."])
D['dog-leash-and-collar'] = (
 "A lead and collar do not need to come as a set. What they do need is compatible hardware — a clip that fits the collar ring, a width that suits your dog's neck, and a weight that does not pull a small dog sideways.",
 ["Check the clip fits the collar ring, the widths suit your dog's neck and the hardware weight will not drag a small dog sideways. Matching hardware matters more than matching colours.",
  "It suits any dog once the hardware is compatible. A tiny dog needs a lighter clip and narrower collar; a strong puller needs a sturdier ring. Choose on size and strength, not on a matching set.",
  "Wipe off mud and check the clip and collar ring for wear every few weeks. Leather collars need conditioning; webbing just needs a gentle wash and a full dry before storing."])
D['hands-free-leash'] = (
 "A hands-free lead feels strange for the first few days. I kept reaching down for a handle that was no longer there and over-correcting at corners because I was steering with my hips instead of my hand.",
 ["Look for a comfortable waist belt, a bungee section that absorbs a pull and a quick-release clip you can reach in a second. Steering happens through your body, so fit around the waist matters.",
  "It suits a hands-free walker with a dog who walks politely. A strong puller can unbalance you, and it takes an adjustment week — give it short sessions before a long route.",
  "Wash the belt and webbing gently after muddy walks and check the bungee and clip each time. Dry fully before storing, since a damp belt against your waist is uncomfortable and wears the elastic."])
D['leash'] = (
 "For something so simple, a leash causes more daily frustration than almost any other pet product. It twists, it slips, it is never quite the length you want, and somehow there is always a knot in it by the time you get home.",
 ["Look for a lead that resists twisting, a clip that stays closed under load and a length that matches your routes. The humble lead earns its place by causing no surprises on a daily walk.",
  "It suits every dog walker — choose length and width for your dog's size and where you walk. A lead that constantly twists or knots is a design problem, not something you just put up with.",
  "Rinse off grit, dry fully before coiling and check the clip and stitching every few weeks. Store it untangled; a lead kept knotted wears at the folds and is harder to trust."])
D['leash-training-a-puppy'] = (
 "The first week of lead training is not about walking anywhere. It is about teaching a puppy that the lead is normal. Clip it on indoors, follow them around, and reward them for moving with you rather than against you.",
 ["Start with a light lead and a comfortable collar or harness, then clip it on indoors before any walk. Reward movement beside you; the early goal is acceptance of the lead, not distance.",
  "It suits every puppy, and the lead should be light and short enough that it does not tangle underfoot. Keep sessions short and positive — a puppy who freezes needs an easier step, not a firmer pull.",
  "Wipe the lead clean and check the clip for wear as the puppy chews and drags it. Replace a frayed lead promptly; a puppy training lead takes more abuse than one used only for walks."])
D['leather-dog-leash'] = (
 "Leather leads look and feel excellent, and they do last — provided you dry them properly and condition them occasionally. Left wet and coiled in a car, leather stiffens, cracks and eventually fails at the fold.",
 ["Look for full-grain leather, a solid clip and stitching you can see is even. Leather feels better in the hand than webbing, but it only lasts if you are willing to dry and condition it.",
  "It suits a walker who looks after their gear and wants a lead that ages well. In a wet climate with no drying routine, webbing is the more forgiving choice — leather left damp will crack.",
  "Wipe off rain, dry slowly away from direct heat and condition occasionally. Never store it coiled while wet, and check the fold near the clip, which is where leather fails first."])
D['off-leash-k9'] = (
 "Most people jump from a short lead straight to no lead. The missing stage is a long line — enough freedom for a dog to make choices, enough control to prevent a bad one becoming a habit.",
 ["Use a long line in an open, safe area before going lead-free, with a harness rather than a collar to protect the neck. The line should drag freely without snagging on undergrowth.",
  "It suits a dog with a solid recall and a handler willing to progress gradually. A dog who ignores recall is not ready — the long line is the stage that proves reliability before you let go.",
  "Check the long line for fraying and the clip for stress after each session, since a trailing line gets caught and dragged. Coil it loosely when dry and never let it snag you or the dog."])
D['off-leash-k9-training'] = (
 "Off-leash training is less about the dog being clever and more about the handler being consistent. A reliable recall is built on thousands of small repetitions in boring places, long before anyone attempts a walk without a lead.",
 ["Start with a long line and a high-value reward, and practise recall in low-distraction places first. Consistency from the handler matters more than any gadget — choose gear that lets you reward quickly.",
  "It suits a dog with a dependable recall and an owner who repeats the basics patiently. If recall is unreliable around distractions, stay on the long line; going lead-free early teaches the wrong lesson.",
  "Inspect the long line, clip and harness after every session, as off-leash training gear sees hard use. Dry wet webbing fully and replace any line that has frayed where it has been dragged."])
D['retractable-dog-leash'] = (
 "Retractable leads feel convenient and they are, in the right hands, on an empty path. The problem is that the thin line gives you very little control, no way to stop a dog quickly, and a real risk of cable burns if it wraps around a hand or a leg.",
 ["Check the brake response and line condition before trusting one, and understand that a thin cord offers little control near roads or crowds. A fixed-length lead is safer where you need to stop a dog quickly.",
  "It suits a calm dog on quiet, open paths with an attentive handler. Around traffic, other dogs or crowds, the lack of control is a real risk — use a standard lead there instead.",
  "Inspect the cord for fraying and the brake mechanism each time, and never let it wrap around a hand or leg. Keep the mechanism clean and dry; a sticking brake is a reason to retire it."])
D['rope-dog-leash'] = (
 "Rope leads have a reputation for being hard-wearing, and the better ones are. They also have a distinctive feel — a little less precise than flat webbing, with a tendency to slide through your hand if the knot arrangement is poor.",
 ["Check the rope thickness sits comfortably in your hand and the end is secured with a sound knot or quality clip. Rope gives a good grip but is less precise than webbing for quick corrections.",
  "It suits a handler who likes a natural feel and a dog who walks steadily. If you need precise control or a soft handle, flat webbing or leather will suit you better than rope.",
  "Check the knot and end clip every few weeks, since rope can fray at the tie point. Dry it fully before storing and avoid leaving it soaked, as a damp rope handle is rough on the hands."])

# ===================== Rehab =====================
D['best-halo-for-blind-dogs'] = (
 "Judge a halo on fit, stability, padding and how little it interferes with hearing and smell. Ignore photographs of heroic dogs in bright colours. Measure behind the ears and around the chest, then give it a week of calm short sessions.",
 ["Judge on fit, stability, padding and how little it blocks hearing and smell. Measure behind the ears and across the chest, then check the adjustment range — a halo that spins protects nothing.",
  "It suits a blind dog who bumps into things but still wants to explore. Give it a week of calm short sessions and compare how often he collides; the right one disappears into the routine.",
  "Wipe the padding clean and check the frame and strap stitching every few weeks. A halo that has gone loose or sits over the eyes needs adjusting — keep the ring clear of the ears and muzzle."])
D['blind-dog-halo'] = (
 "The first time I saw a blind dog wearing a halo I thought it looked strange — a soft padded ring around the head, like a tiny bumper car. Then I watched the dog cross a room without hesitating, bump the ring gently against a table corner, turn their head slightly and carry on.",
 ["Look for a padded ring on a stable harness that stays clear of the ears and eyes. The halo works by meeting obstacles first, so padding and a secure fit matter far more than the colour.",
  "It suits a blind dog who bumps into furniture yet still wants to move independently. It does not restore sight — it gives a physical warning. Combine it with a consistent layout and verbal cues.",
  "Wipe the ring padding regularly and check the harness straps and frame for looseness. Keep the ring free of the eyes and ears, and replace it if the padding wears through to the frame."])
D['diy-lick-sleeve'] = (
 "An old sock can protect a wound for an hour in an emergency, but homemade sleeves rarely stay put, give no support and are hard to keep clean around an incision. The material stretches, the edges roll, and a determined dog chews through them in minutes.",
 ["A purpose-made sleeve beats an improvised one on support bars, adjustability and cleanability. If you must improvise briefly, use soft clean fabric — but expect it to roll, stretch and fail quickly.",
  "A sock is fine for an hour in an emergency, not for a recovery week. For a real incision, ask your vet about a proper sleeve — a reopened wound costs far more than the garment.",
  "Hand wash a purpose-made sleeve in warm water and dry flat; never use a hot dryer, which damages the support bars. Keep a spare so one can dry fully before it goes back on."])
D['dog-lick-sleeve'] = (
 "The cone is miserable for a lot of dogs: it clatters into the bowl, catches on doorframes and makes them bump into things. A sleeve covering the leg instead lets a dog eat, drink and see normally while still protecting the wound — the difference is largest in the first seven days.",
 ["Look for support bars that hold the fabric off the wound, straps that adjust and a material you can clean properly. Fit and breathability matter more than the sleeve's appearance.",
  "It suits a dog with a lower-leg incision who hates the cone. Ask your vet whether a sleeve suits your dog's particular wound — location matters, and near the shoulder or face it will not work.",
  "Put it on before your dog can reach the wound and check it after meals and outdoor time. Hand wash warm and dry flat, never in a hot dryer; a wet sleeve must dry fully before going back on."])
D['halo-for-dogs-blind'] = (
 "Dogs who lose their sight do not lose the desire to explore. What they lose is the ability to judge where solid objects are. A halo gives a physical warning a fraction of a second before contact, which prevents the bumps that make a dog hesitant.",
 ["Choose a light, stable halo with padding clear of the ears and a harness that will not spin. Fit matters most — a halo that rides up over the eyes blocks senses instead of protecting the head.",
  "It suits a blind dog who still wants to explore but bumps into furniture. Used with a consistent home layout and verbal cues, it helps the dog move around on their own terms.",
  "Wipe the ring clean and check the harness fit each week, since a loose halo slides over the eyes. Replace worn padding and keep the frame light — extra weight makes a dog reluctant to wear it."])
D['halo-harness'] = (
 "The ring is the visible part and gets all the attention. The harness is what makes it usable. A halo that slips, spins or rides up over the eyes is worse than useless — it interferes with hearing and smell while protecting nothing.",
 ["Look for a stable lightweight frame, padding clear of the ears and an adjustment range that suits your dog's head and chest. The harness, not the ring, decides whether the halo stays put.",
  "It suits a blind dog whose current halo slips or spins. If the ring rides over the eyes or blocks the ears, the fit is wrong — a poorly fitted halo makes navigation harder, not easier.",
  "Check the harness straps and frame alignment every few days at first, then weekly. Wipe the padding clean and adjust as needed so the ring stays level and clear of the eyes and ears."])
D['halo-harness-for-blind-dogs'] = (
 "A halo works best in a home set up for a blind dog. Keep furniture in the same place, put a textured mat at the top and bottom of stairs, and use a verbal cue before you approach so you never startle them. Predictability does most of the work.",
 ["Choose a halo with a stable fit and pair it with a predictable home: furniture in fixed spots, mats at stairs and verbal cues before you approach. The halo is a safety net, not a replacement for a safe layout.",
  "It suits a blind dog in a home where you can keep the layout consistent. Block hazards reliably — a gate that is sometimes closed teaches nothing. The halo helps when something changes.",
  "Wipe the ring and check the harness fit weekly, keeping the padding clear of ears and eyes. Keep a consistent routine for putting it on so the dog accepts it without a struggle."])
D['lick-granuloma-sleeve'] = (
 "A lick granuloma is a sore created by repeated licking, often linked to anxiety, boredom or an underlying skin issue. Covering the area can break the cycle but not the cause. A sleeve stops the physical damage while you work on exercise, enrichment and veterinary advice.",
 ["Look for a sleeve that covers the exact area with support bars and straps that hold it in place. It should stop access to the sore without rubbing — the underlying cause still needs addressing.",
  "It suits a dog with a lower-leg granuloma as part of a wider plan. Covering alone rarely solves it, since anxiety, boredom or skin disease usually sits underneath. Get veterinary advice too.",
  "Wash the sleeve warm and dry flat, and check that the covered skin stays clean and dry. Inspect the area daily — if the sore worsens or spreads, the cause is not being treated."])
D['lick-sleeve'] = (
 "A lick sleeve covers a wound so a dog cannot reach it with their tongue. It is an alternative to the cone for many leg injuries, and for a lot of dogs it is a far kinder week. The caveat is that not every wound suits one — location matters, and your vet's advice comes first.",
 ["Check that the sleeve suits the wound location, has support bars and adjusts securely. For a lower-leg incision it is a kinder option than a cone; for the shoulder, face or flank it will not work.",
  "It suits many dogs with a lower-leg wound who find the cone miserable. Ask your vet before surgery — location and the dog's temperament decide whether a sleeve is appropriate.",
  "Put it on before your dog can reach the wound and check it after meals, outdoors and before bed. Hand wash warm, dry flat and never use a hot dryer, which damages the support bars."])
D['lick-sleeve-amazon'] = (
 "Buying a sleeve online means you cannot test the fit, so measure carefully and read the size chart rather than guessing from breed. Check the return policy, look for clear information on support bars and cleaning, and be wary of listings with one generic image and no measurements.",
 ["Measure the leg at its widest point and compare it to a real size chart, not a breed guess. Check for support bars, cleaning instructions and a sensible return policy before you order.",
  "It suits a buyer willing to measure carefully. Since you cannot test the fit, a listed size range and clear photos matter — if a seller gives no measurements, look elsewhere.",
  "On arrival, check the fit before the wound needs it and keep the packaging for returns. Wash warm and dry flat in use, and inspect the support bars to be sure they are intact."])
D['lick-sleeve-coupon'] = (
 "A discount is worth having, but not at the cost of fit or construction. When you compare prices, check whether support bars are included, whether the straps are adjustable and whether the material can be cleaned. A cheaper sleeve replaced mid-recovery is not a saving.",
 ["Compare on support bars, adjustable straps and cleanable material before price. Ask your vet which features matter for your dog's wound, then shop on those rather than on the coupon alone.",
  "It suits a cost-conscious buyer who still checks the basics. A discount on a sleeve that must be replaced halfway through recovery is no saving — the wound matters more than the deal.",
  "Wash the sleeve warm and dry flat, and inspect straps and bars regularly. Keep a spare if you can, so protection continues while one dries — a gap in coverage undoes the saving."])
D['lick-sleeve-dogs'] = (
 "The same sleeve will not fit a terrier and a labrador, and a one-size claim usually means a poor fit for both. Measure the leg at its widest point and compare it to a real size chart. Recheck a day or two after surgery, because swelling changes the fit considerably.",
 ["Measure the leg at its widest point and use a real size chart — ignore one-size claims. Recheck after surgery too, since swelling in the first forty-eight hours changes the fit a lot.",
  "It suits dogs of any size once measured correctly. A sleeve that slides down or rubs raw is not doing its job whatever the label says, so match the size to the actual leg, not the breed.",
  "Check the fit daily in the first week and wash warm, drying flat. Keep the covered skin clean and dry, and re-measure if swelling changes — a sleeve that rubs needs swapping, not enduring."])
D['lick-sleeve-petsmart'] = (
 "Large pet retailers stock several versions of a lick sleeve, and the differences are mostly in construction rather than branding. Look for metal support bars, how the straps adjust and whether the material can be cleaned properly — those three points matter more than the name on the packet.",
 ["Compare metal support bars, strap adjustment and cleanability across versions — those differences matter more than branding. A purpose-built sleeve designed around those features beats a generic one.",
  "It suits a buyer comparing options on a shelf. Choose on construction and fit, not the packet; a well-made sleeve from a specialist often outperforms a bigger name at the same price.",
  "Wash warm and dry flat, and check the bars and straps each time it is worn. Keep a spare to avoid a gap in protection while one dries, and store it clean and fully dry."])
D['lick-sleeve-reviews'] = (
 "Reviews are useful for patterns rather than individual stories. If several owners mention a sleeve sliding down or a dog chewing through it, believe them. Look for reviews from dogs of a similar size and similar surgery — that comparison predicts far more than the star rating alone.",
 ["Read for patterns: repeated notes about sliding down or a dog chewing through matter more than one glowing story. Look for reviewers with a similar dog size and surgery to your own.",
  "It suits anyone choosing online. Weigh the detailed reviews from comparable dogs over the star average; vague praise tells you little about whether the sleeve will fit and hold on your dog.",
  "Once bought, still check the fit yourself — reviews cannot measure your dog. Wash warm and dry flat, and inspect straps and bars regularly against the problems reviewers flagged."])
D['licksleeve'] = (
 "Put the sleeve on in the morning before your dog can reach the wound. Check it after meals, after outdoor time and before bed. Keep a spare if you can, because a wet sleeve needs to dry fully before it goes back on, and you do not want a gap in protection.",
 ["For daily use, prioritise a sleeve you can put on quickly, clean easily and keep spare. Comfort and a secure fit matter more than extras, since it goes on every morning of the recovery week.",
  "It suits a dog in the first week after a lower-leg procedure. Check it after meals, outdoor time and before bed — a sleeve that slips off unseen leaves the wound unprotected.",
  "Hand wash in warm water and dry flat; never use a hot dryer, as heat damages the support bars. Keep a spare so a wet sleeve never forces a gap in protection."])
D['licksleeve-reviews'] = (
 "Focus on reviews that mention the dog's size, the type of surgery and how long the sleeve was worn. Those details let you compare like with like. Look especially for comments about fit after swelling and about cleaning — the two areas where these products most often disappoint.",
 ["Look for reviews naming the dog's size, surgery and wear time — those let you compare like with like. Pay special attention to comments on fit after swelling and on cleaning, the two common failures.",
  "It suits an online buyer wanting signal over noise. A consistent pattern across detailed reviews tells you more than any single rating, especially about fit and durability in real recoveries.",
  "After buying, verify the fit yourself and check it daily through recovery. Wash warm and dry flat, and watch for the problems detailed reviewers reported so you can catch them early."])
D['no-lick-sleeve-for-dogs'] = (
 "There are situations where a sleeve is the wrong tool. Wounds near the shoulder, flank, face or tail cannot be protected this way, and a dog genuinely frantic about anything on their leg may be worse off. Infection, heavy discharge and swelling need veterinary attention, not a different garment.",
 ["First check the wound location: sleeves suit lower-leg areas, not shoulder, flank, face or tail. Look for a vet's recommendation before buying, and never use one over an infected or heavily discharging wound.",
  "It is not right for every dog. A frantic dog, a wound in the wrong place or signs of infection all point to a different approach — defer to your vet rather than forcing a sleeve to work.",
  "If you do use one, check the skin daily for rubbing or trapped moisture and wash the sleeve warm, drying flat. Stop and call the vet if the wound looks worse or the dog becomes more distressed."])
D['wholesale-pet-supplies'] = (
 "A wholesale range should look like it came from one company. Check that sizing, materials and design language are consistent across categories, because a rack assembled from five factories is hard to merchandise. Ask about the supplier's best reorders — those are what customers come back for.",
 ["Check sizing, materials and design language are consistent across categories, and ask which items reorder best. Breadth only helps when quality holds across it — a mismatched range is hard to merchandise.",
  "It suits a retailer building a coherent range rather than chasing single cheap items. Ask about reorders and minimum quantities, and choose a supplier whose bestsellers fit your customers.",
  "For the buyer, care means checking consistency when samples arrive and rechecking each reorder. For the end customer, follow the garment's own wash and care label for whatever they purchase."])

def affected_posts(posts):
    tpl = ("Start with your pet's size", "Clean it gently", "Focus on fit, construction")
    return [p for p in posts if any(
        any(f.get('a', '').strip().startswith(t) for t in tpl)
        for f in p.get('faq', []))]


def apply(write=False):
    data = json.loads((ROOT / 'data' / 'posts.json').read_text(encoding='utf-8'))
    posts = data['posts']
    aff = affected_posts(posts)
    aff_slugs = {p['slug'] for p in aff}
    missing = aff_slugs - set(D)
    extra = set(D) - aff_slugs
    print('affected posts:', len(aff), '| rewrite entries:', len(D))
    print('missing entries:', sorted(missing))
    print('extra entries:', sorted(extra))

    # overlay hand-trimmed excerpts (only for the 60 rewritten posts)
    for slug, exc in _EXCERPTS.items():
        if slug in D:
            old_exc, answers = D[slug]
            D[slug] = (exc, answers)

    # quality checks
    for slug, (exc, answers) in D.items():
        assert 20 <= len(exc) <= 159, f'{slug}: excerpt len {len(exc)}'
        assert '...' not in exc and '…' not in exc, f'{slug}: ellipsis in excerpt'
        assert exc.rstrip()[-1] in '.!?', f'{slug}: excerpt not ended'
        assert len(answers) == 3, f'{slug}: need 3 answers'

    # ensure answers are unique across all posts after rewrite
    all_answers = [a for (_, ans) in D.values() for a in ans]
    assert len(all_answers) == len(set(all_answers)), 'duplicate answer text found'

    if write:
        for p in posts:
            if p['slug'] in D:
                exc, answers = D[p['slug']]
                p['excerpt'] = exc
                for f, newa in zip(p.get('faq', []), answers):
                    f['a'] = newa
        (ROOT / 'data' / 'posts.json').write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print('WRITTEN to data/posts.json')
    else:
        print('DRY RUN OK - no file written')


if __name__ == '__main__':
    import sys
    apply(write='--write' in sys.argv)
