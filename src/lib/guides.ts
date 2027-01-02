import type { ProductKey } from "./catalog";
import { media, type Photo } from "./media";

/**
 * Buying guides at /patch-guides/<slug>/. Each answers one kind of search
 * ("custom patches for clothing brands") with its own advice. They are guides,
 * not product categories: products stay the three types in catalog.ts.
 *
 * Keep prices, minimums and delivery times out of here until they are confirmed
 * in business.ts.
 */
export type Guide = {
  slug: string;
  /** Short link text. */
  label: string;
  title: string;
  description: string;
  /** First the short phrase, then the longer, more specific ones. */
  keywords: string[];
  h1: string;
  lead: string;
  card: string;
  products: ProductKey[];
  photo: Photo;
  spec: { label: string; value: string }[];
  sections: { title: string; text: string[] }[];
  checklist: string[];
  faqs: { q: string; a: string }[];
};

const { work, factory, production } = media;

export const guides: Guide[] = [
  {
    slug: "custom-patches-for-clothing-brands",
    label: "Clothing Brands",
    title: "Custom Patches for Clothing Brands",
    description: "Custom logo patches for clothing brands and streetwear labels: how to choose embroidered or woven, backing, size and private-label packaging.",
    keywords: ["clothing patches", "custom patches for clothing brands", "custom logo patches for streetwear brands", "private label patches for apparel", "woven brand patches for hoodies", "embroidered patches for clothing manufacturers"],
    h1: "Custom patches for clothing brands",
    lead: "Logo patches, woven brand badges and statement pieces for hoodies, denim, outerwear and accessories.",
    card: "Logo badges and brand labels for streetwear, denim and outerwear collections.",
    products: ["embroidered", "woven"],
    photo: work.liberty,
    spec: [
      { label: "Patch type", value: "Embroidered for texture, woven for small lettering" },
      { label: "Backing", value: "Sew-on for production garments, iron-on for retail packs" },
      { label: "Border", value: "Cut edge for logo outlines, folded edge for woven labels" },
      { label: "Common sizes", value: "2–3 in on the chest or sleeve, 1–2 in as a hem or cuff badge" },
    ],
    sections: [
      {
        title: "Embroidered or woven for a brand logo?",
        text: [
          "Embroidery gives a logo body. Raised satin stitching catches the light and reads from a distance, which suits bold marks on fleece, denim and heavy cotton. Its limit is detail: very small letters and hairlines close up once they are sewn.",
          "Woven patches solve that problem. The fine threads hold small text and thin lines, and the patch stays flat against lighter fabric such as jersey. Many labels use both: an embroidered front logo and a woven badge at the hem.",
        ],
      },
      {
        title: "Plan the patch with the garment",
        text: [
          "Tell us the fabric, its colour and where the patch sits. A patch that will be sewn into a cuff needs clear space at the edge for the stitch line, and a patch on stretch fabric should be lighter than one on a denim jacket.",
          "If your factory attaches the patches, sew-on is the usual choice. If you sell the patch itself as merchandise, iron-on backing and individual packaging make more sense.",
        ],
      },
    ],
    checklist: ["Logo in vector format or high resolution", "Garment fabric and colour", "Patch width, height and position", "Who attaches the patch: your factory or the customer", "Packaging or backing-card requirements"],
    faqs: [
      { q: "Can you make private-label patches for my clothing brand?", a: "Yes. Patches are made to your design, and custom packaging requirements can be included in your quotation." },
      { q: "Which patch is best for a logo with small text?", a: "Woven. Its finer threads keep small lettering readable where embroidery would fill in." },
      { q: "Can one order include several logo versions?", a: "Yes. List the size and quantity for each version in your inquiry so that each design can be priced." },
    ],
  },
  {
    slug: "custom-uniform-patches",
    label: "Uniforms & Workwear",
    title: "Custom Uniform Patches & Workwear Badges",
    description: "Custom uniform patches for workwear, security and company teams. Compare sew-on and Velcro backing, plan sizes and keep repeat orders consistent.",
    keywords: ["uniform patches", "custom uniform patches", "embroidered company logo patches for uniforms", "sew-on workwear patches in bulk", "velcro name patches for uniforms", "security uniform patches manufacturer"],
    h1: "Custom uniform patches",
    lead: "Company, security and workwear patches that survive regular washing and look the same on every reorder.",
    card: "Hard-wearing company and workwear badges that stay consistent between orders.",
    products: ["embroidered", "woven"],
    photo: factory.heads,
    spec: [
      { label: "Patch type", value: "Embroidered; woven where there is a lot of text" },
      { label: "Backing", value: "Sew-on for permanent wear, Velcro for shared or changing kit" },
      { label: "Border", value: "Merrowed on rounds, shields and rectangles" },
      { label: "Common sizes", value: "3–4 in shoulder patches, about 4 × 1 in name strips" },
    ],
    sections: [
      {
        title: "Choose the backing by how the uniform is washed",
        text: [
          "Workwear is washed often, so stitching around the edge is the safest way to keep a badge in place. Iron-on adhesive is convenient, but repeated hot washing will eventually work it loose unless the patch is also sewn.",
          "Velcro is useful when staff change roles, when jackets are shared, or when badges must come off before laundry. The loop side is sewn to the garment once, and the patch can then be swapped.",
        ],
      },
      {
        title: "Keep every reorder the same",
        text: [
          "Uniform programmes run for years. Approve one artwork proof, note the thread colours and the finished size, and quote that same specification each time you reorder. This matters more than any single design choice.",
          "If different departments need different text, keep the outline, border and colours fixed and change only the wording. The set will look like one family on site.",
        ],
      },
    ],
    checklist: ["Company logo and brand colour references", "Garment type and how it is washed", "Shoulder, chest or back position", "Names, roles or departments that change", "Expected reorder pattern"],
    faqs: [
      { q: "Are sew-on or iron-on patches better for work uniforms?", a: "Sew-on. A stitched edge holds through frequent washing better than adhesive alone." },
      { q: "Can you make patches with different names or departments?", a: "Yes. Send a list with the exact text and the quantity for each one, and we include it in the quotation." },
      { q: "Will a repeat order match my first one?", a: "We produce from the approved specification and thread references, so repeat orders are made to match. Mention your earlier order when you ask for a quote." },
    ],
  },
  {
    slug: "custom-patches-for-sports-teams",
    label: "Sports Teams",
    title: "Custom Patches for Sports Teams & Clubs",
    description: "Custom team patches for sports clubs: embroidered crests, sublimated sleeve badges and tournament patches, with the right backing for kits.",
    keywords: ["team patches", "custom patches for sports teams", "embroidered football club crest patches", "baseball team patches in bulk", "sublimation sleeve patches for jerseys", "tournament patches for youth teams"],
    h1: "Custom patches for sports teams",
    lead: "Club crests, sleeve badges and tournament patches for kits, jackets and supporters’ merchandise.",
    card: "Crests, sleeve badges and tournament patches for kits and jackets.",
    products: ["embroidered", "sublimation"],
    photo: factory.hoops,
    spec: [
      { label: "Patch type", value: "Embroidered for crests, sublimation for light jerseys and full-colour art" },
      { label: "Backing", value: "Sew-on for match kit, iron-on for supporters’ items" },
      { label: "Border", value: "Merrowed on round badges, cut edge on shield crests" },
      { label: "Common sizes", value: "2.5–3.5 in crests, 2–3 in sleeve badges" },
    ],
    sections: [
      {
        title: "Match the patch to the jersey fabric",
        text: [
          "A dense embroidered crest looks right on a training jacket or a heavy jersey, but on thin performance polyester it can pull the fabric and feel stiff against the skin. Sublimation patches are flatter and lighter, and they print gradients and sponsor artwork without extra thread changes.",
          "Check the heat limit of the fabric before choosing iron-on. Some performance polyesters mark or shrink under a press, and sewing is safer for those.",
        ],
      },
      {
        title: "Crests, seasons and tournaments",
        text: [
          "A club crest rarely changes, so it is worth ordering with the whole season in mind. Tournament and anniversary patches carry a date, so order those separately and count players, staff and souvenirs before you ask for a quote.",
          "We make team, league and university designs for the organisations that own them, or for buyers they have authorised.",
        ],
      },
    ],
    checklist: ["Crest artwork and club colours", "Jersey or jacket fabric", "Quantity for players, staff and supporters", "Date the patches are needed", "Permission to use the club or league logo"],
    faqs: [
      { q: "Should team patches be embroidered or sublimated?", a: "Embroidered for jackets and traditional crests. Sublimated for lightweight jerseys and for designs with gradients or many colours." },
      { q: "Can you make patches for a youth league or tournament?", a: "Yes. Send the design, the event date and the quantity for each team, and we confirm timing in the quotation." },
      { q: "Can I order patches with a professional team’s logo?", a: "Only if you own the logo or have the owner’s permission to use it." },
    ],
  },
  {
    slug: "custom-patches-for-hats-and-caps",
    label: "Hats & Caps",
    title: "Custom Patches for Hats & Caps",
    description: "Custom hat patches in bulk: sizes that fit a cap front, the best shapes for curved panels, and how to attach patches to trucker hats and beanies.",
    keywords: ["hat patches", "custom patches for hats", "embroidered patches for trucker hats", "custom cap patches in bulk", "woven patches for beanies", "iron-on hat patches with logo"],
    h1: "Custom patches for hats and caps",
    lead: "Front-panel logos and side badges sized to sit flat on a curved crown.",
    card: "Front-panel logos and side badges sized for curved crowns and beanies.",
    products: ["embroidered", "woven"],
    photo: work.chief,
    spec: [
      { label: "Patch type", value: "Embroidered for bold logos, woven for a slim profile" },
      { label: "Backing", value: "Iron-on with a cap press, or sew-on" },
      { label: "Border", value: "Merrowed on rounds, cut edge on custom outlines" },
      { label: "Common sizes", value: "2–2.5 in high and up to about 4 in wide on the front" },
    ],
    sections: [
      {
        title: "Size comes first on a cap",
        text: [
          "A cap front gives you less room than it appears to. Structured caps usually take a patch of about two to two and a half inches in height before it reaches the curve at the top. Low-profile caps take less.",
          "Wide, shallow shapes follow the crown more easily than tall ones. Rectangles with rounded corners, ovals and small rounds all sit well, while long points on a custom outline tend to lift.",
        ],
      },
      {
        title: "Attaching patches to different hats",
        text: [
          "Foam and cotton fronts accept a heat press with a curved cap platen, but foam needs care because too much heat flattens it. Beanies stretch, so a small woven patch sewn at the cuff works better than a thick one.",
          "Measure the cap you will actually use and send us that size with your artwork. A paper cut-out taped to the crown is a quick way to check it before you order.",
        ],
      },
    ],
    checklist: ["Cap style: structured, low-profile, trucker or beanie", "Usable front-panel height and width", "Heat press or sewing", "Logo artwork", "Quantity for each cap colour"],
    faqs: [
      { q: "What size should a custom hat patch be?", a: "For most structured caps, about 2 to 2.5 inches high and no wider than about 4 inches. Measure your own cap to be sure." },
      { q: "Can iron-on patches be used on trucker hats?", a: "Yes, on many of them, with a cap press and moderate heat. Test one first, because foam fronts can flatten." },
      { q: "Which patch is best for beanies?", a: "A small woven patch, sewn on. It is thin and flexible, so it moves better with the knit." },
    ],
  },
  {
    slug: "custom-back-patches-for-jackets",
    label: "Jackets & Back Patches",
    title: "Custom Back Patches for Jackets & Clubs",
    description: "Large custom back patches for jackets, vests and clubs. Learn how size, stitch coverage, backing and border affect weight, drape and cost.",
    keywords: ["back patches", "custom back patches for jackets", "large embroidered back patches", "motorcycle club patches custom made", "denim jacket patches with logo", "sew-on vest patches for clubs"],
    h1: "Custom back patches for jackets",
    lead: "Large-format pieces for denim, leather and varsity jackets, with matching chest and sleeve badges.",
    card: "Large-format designs for denim, leather and varsity jackets and club vests.",
    products: ["embroidered", "sublimation"],
    photo: work.texas,
    spec: [
      { label: "Patch type", value: "Embroidered for depth, sublimation for picture artwork" },
      { label: "Backing", value: "Sew-on" },
      { label: "Border", value: "Merrowed on simple outlines, cut edge on detailed ones" },
      { label: "Common sizes", value: "8–12 in across the back, 3–4 in on the chest" },
    ],
    sections: [
      {
        title: "Large patches behave differently",
        text: [
          "A ten-inch patch with stitching over its whole surface is heavy and stiff. Leaving parts of the twill base visible reduces weight, helps the jacket drape, and usually lowers the cost because fewer stitches are sewn.",
          "Detail is easier at this scale. Lettering that would be lost on a sleeve badge becomes clear, so a back patch is the right place for a full emblem with a name and a location.",
        ],
      },
      {
        title: "Why back patches should be sewn",
        text: [
          "Adhesive alone struggles to hold a large, heavy patch on a garment that bends every time it is worn. On leather, heat can also damage the surface. Sewing around the edge is the dependable method for both.",
          "For a complete set, plan the back patch with the top and bottom rockers and the chest badge together, so that colours, border and lettering match.",
        ],
      },
    ],
    checklist: ["Jacket size and usable back width", "Full or partial stitch coverage", "Separate rockers or one piece", "Matching chest or sleeve badges", "Confirmation that the emblem is yours to use"],
    faqs: [
      { q: "How big is a standard back patch?", a: "Most are between 8 and 12 inches wide. Measure the flat area between the jacket’s seams and leave a margin." },
      { q: "Can a back patch be ironed on to leather?", a: "We do not recommend it. Heat can mark leather, so have the patch sewn on." },
      { q: "Do you make club patches with rockers?", a: "Yes, for clubs that own the design. Send the full layout so that all the pieces are made to match." },
    ],
  },
  {
    slug: "custom-event-and-promotional-patches",
    label: "Events & Promotions",
    title: "Custom Event & Promotional Patches",
    description: "Custom promotional patches for events, campaigns and giveaways. Full-colour sublimation, iron-on backing and packing advice for bulk orders.",
    keywords: ["promotional patches", "custom event patches", "full colour promotional patches in bulk", "souvenir patches for events", "custom patches for giveaways", "printed iron-on patches for campaigns"],
    h1: "Custom event and promotional patches",
    lead: "Colourful patches for launches, festivals, fundraisers and brand giveaways.",
    card: "Full-colour giveaways and souvenirs for launches, festivals and campaigns.",
    products: ["sublimation", "embroidered"],
    photo: work.eventBox,
    spec: [
      { label: "Patch type", value: "Sublimation for full-colour art, embroidered for a keepsake feel" },
      { label: "Backing", value: "Iron-on, so people can apply it at home" },
      { label: "Border", value: "Merrowed for a classic look, cut edge for unusual outlines" },
      { label: "Common sizes", value: "2.5–3.5 in" },
    ],
    sections: [
      {
        title: "Artwork that works as a giveaway",
        text: [
          "Event art is often an illustration rather than a logo, with shading and many colours. Sublimation prints that artwork directly into polyester fabric, so the number of colours does not limit the design.",
          "Choose embroidery when the patch is the souvenir itself. Stitched texture feels more valuable in the hand, and a simple drawing with a few strong colours suits it well.",
        ],
      },
      {
        title: "Work back from the event date",
        text: [
          "Allow time for the artwork proof, production, international shipping and any customs check, and then add a margin. Give us the date you need patches in hand rather than the event date.",
          "Tell us how they will be handed out. Loose patches in counted bundles suit a busy stand, while individual bags suit mailing and retail.",
        ],
      },
    ],
    checklist: ["Finished artwork, or a sketch to develop", "Date the patches must arrive", "Delivery country", "Loose, bundled or individually packed", "Total quantity, with spares"],
    faqs: [
      { q: "Which patch is best for a full-colour event design?", a: "Sublimation. It prints gradients, shading and photographic detail without a limit on colours." },
      { q: "Can promotional patches be packed individually?", a: "Yes, on request. Include the packaging you need in your inquiry so that it is part of the quotation." },
      { q: "How early should I order event patches?", a: "As early as you can. Send us your in-hand date and delivery country, and we confirm what is possible before you commit." },
    ],
  },
  {
    slug: "wholesale-bulk-custom-patches",
    label: "Wholesale & Bulk",
    title: "Wholesale Custom Patches in Bulk",
    description: "Buy wholesale custom patches direct from the manufacturer. See what affects bulk patch pricing and what to send for an accurate quotation.",
    keywords: ["wholesale patches", "wholesale custom patches in bulk", "bulk embroidered patches manufacturer", "custom patch supplier for distributors", "how much do custom patches cost in bulk", "patch manufacturer with worldwide shipping"],
    h1: "Wholesale custom patches in bulk",
    lead: "For distributors, resellers and brands that need many patches per design and the same result each time.",
    card: "What affects bulk pricing, and what to send for an accurate quotation.",
    products: ["embroidered", "sublimation", "woven"],
    photo: work.spreadFlags,
    spec: [
      { label: "Patch type", value: "Embroidered, sublimation or woven" },
      { label: "Backing", value: "Iron-on, sew-on or Velcro" },
      { label: "Pricing", value: "Quoted by size, quantity, coverage and finish" },
      { label: "Supply", value: "One-off runs, repeat orders, OEM and private label" },
    ],
    sections: [
      {
        title: "What decides the price of bulk patches",
        text: [
          "Machine time is the largest factor. A bigger patch with full stitch coverage takes longer to sew than a small one that shows the twill base. Backing, border type, special packing and the number of separate designs are added to that.",
          "Set-up work, such as digitising a logo, is done once per design. Spread over a large run it adds little to each patch, which is why a thousand pieces of one design normally cost less each than a hundred pieces of ten designs.",
        ],
      },
      {
        title: "How to compare quotations fairly",
        text: [
          "Give every supplier the same details: exact size, patch type, stitch coverage, border, backing, quantity and destination. Prices for a “three-inch patch” mean little if one supplier assumes half coverage and another assumes full.",
          "Ask what is included. Artwork proofs, samples, packing and freight can each be inside or outside the price. Ours are set out in the quotation, so you can see what you are paying for.",
        ],
      },
    ],
    checklist: ["Quantity for each design", "Width and height", "Patch type, border and backing", "Delivery country and deadline", "Packing or labelling instructions"],
    faqs: [
      { q: "How much do custom patches cost in bulk?", a: "It depends on size, quantity, patch type, stitch coverage and backing. Send those details for a quotation based on your exact patch." },
      { q: "Is there a minimum order for wholesale patches?", a: "The minimum depends on the patch type, size and backing. Tell us the quantity you have in mind and we confirm it with your quotation." },
      { q: "Do you supply patches to resellers and distributors?", a: "Yes, including repeat orders and private-label packaging." },
    ],
  },
  {
    slug: "custom-iron-on-patches",
    label: "Iron-On Patches",
    title: "Custom Iron-On Patches: Buying & Care Guide",
    description: "Custom iron-on patches explained: which fabrics work, how to apply them, how long they last, and when sew-on is the better choice.",
    keywords: ["iron-on patches", "custom iron-on patches", "custom iron-on logo patches in bulk", "how to apply iron-on patches", "iron-on embroidered patches for clothes", "do iron-on patches stay on in the wash"],
    h1: "Custom iron-on patches",
    lead: "Heat-seal backing on embroidered, woven or sublimation patches: quick to apply and popular for retail.",
    card: "Which fabrics take heat-seal backing, how to apply it, and how long it lasts.",
    products: ["embroidered", "sublimation", "woven"],
    photo: factory.trimming,
    spec: [
      { label: "Patch type", value: "Available on embroidered, sublimation and woven patches" },
      { label: "Good fabrics", value: "Cotton, denim, canvas and many cotton blends" },
      { label: "Avoid", value: "Nylon, leather, waterproof and other heat-sensitive fabrics" },
      { label: "Best for", value: "Retail packs, promotions and quick decoration" },
    ],
    sections: [
      {
        title: "How to apply an iron-on patch",
        text: [
          "Pre-heat the iron without steam, place the patch on a clean and dry garment, and cover it with a thin cloth. Press firmly and hold still rather than sliding the iron. Turn the garment inside out, press again from the back, then let it cool completely before you test the edges.",
          "The right temperature and time depend on the adhesive and the fabric, so follow the instructions supplied with your order and try one patch first. A heat press gives more even results than a hand iron, which matters for larger runs.",
        ],
      },
      {
        title: "Do iron-on patches stay on in the wash?",
        text: [
          "A well-pressed patch on cotton or denim holds up to normal washing. Wash the garment inside out in cool water and avoid the tumble dryer, because heat softens the adhesive again.",
          "For workwear, children’s clothes or anything washed hot and often, add a line of stitching around the edge. You keep the easy positioning of iron-on and gain the strength of sew-on.",
        ],
      },
    ],
    checklist: ["Garment fabric, and whether it tolerates heat", "Hand iron or heat press", "How often the item is washed", "Patch type, size and quantity", "Whether customers need printed instructions"],
    faqs: [
      { q: "What fabrics can iron-on patches be used on?", a: "Cotton, denim, canvas and many cotton blends. Avoid nylon, leather, waterproof coatings and fabrics that cannot take an iron." },
      { q: "Can iron-on patches also be sewn?", a: "Yes. Stitching the edge after pressing is the most secure option for items that are washed often." },
      { q: "Are iron-on patches a separate product?", a: "No. Iron-on is a backing you can choose for our embroidered, sublimation and woven patches." },
    ],
  },
  {
    slug: "custom-velcro-patches",
    label: "Velcro Patches",
    title: "Custom Velcro Patches: Hook-and-Loop Guide",
    description: "Custom Velcro patches with hook-and-loop backing for tactical gear, bags, uniforms and teams. Learn sizes, loop panels and ordering details.",
    keywords: ["velcro patches", "custom velcro patches", "hook and loop patches for tactical gear", "removable patches for uniforms", "custom morale patches in bulk", "velcro patches for bags and backpacks"],
    h1: "Custom Velcro patches",
    lead: "Hook-and-loop backing for patches that need to come off, change or move between garments.",
    card: "Removable hook-and-loop patches for gear, bags, uniforms and teams.",
    products: ["embroidered", "sublimation", "woven"],
    photo: production.head,
    spec: [
      { label: "Patch type", value: "Available on embroidered, sublimation and woven patches" },
      { label: "Hook side", value: "On the back of the patch" },
      { label: "Loop side", value: "On the garment or bag; supplied on request" },
      { label: "Common sizes", value: "3 × 2 in flags and badges, up to about 3.5 in rounds" },
    ],
    sections: [
      {
        title: "How hook-and-loop patches work",
        text: [
          "The rough hook side is fixed to the patch, and the soft loop side belongs on the garment. Tactical vests, caps and backpacks often have a loop panel already, so check yours first and size the patch to fit inside it.",
          "If there is no panel, ask us to supply loop pieces cut to the same outline. Sew those to the garment, and any patch in the set can be used in the same place.",
        ],
      },
      {
        title: "Where Velcro is the right choice",
        text: [
          "Choose it for teams that swap names or roles, morale patches that people collect and trade, and gear that goes into the wash without its badges. It adds thickness, so it is less suitable for light shirts and for very small patches.",
          "Close the hook side against a piece of loop before washing or storing. This keeps lint out of the hooks and stops them catching on other clothing.",
        ],
      },
    ],
    checklist: ["Size of the existing loop panel, if any", "Whether you need matching loop pieces", "Patch type and outline", "Different names or versions in the set", "Quantity for each version"],
    faqs: [
      { q: "Do Velcro patches come with both sides?", a: "The hook side is on the patch. Matching loop pieces are supplied on request, so mention them in your inquiry." },
      { q: "Can Velcro patches be washed?", a: "Take the patch off first if you can. If not, cover the hooks with a loop piece so that they do not collect lint." },
      { q: "Can woven and sublimation patches have Velcro backing?", a: "Yes, subject to size and design. Hook-and-loop backing is available on all three patch types." },
    ],
  },
];
