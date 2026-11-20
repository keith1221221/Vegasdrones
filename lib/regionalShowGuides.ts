export type RegionalShowGuide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  audience: string;
  sections: { title: string; paragraphs: string[] }[];
  comparison: { heading: string; columns: [string, string, string]; rows: [string, string, string][] };
  brief: { title: string; items: string[] };
  example: { title: string; location: string; image: string; alt: string; body: string; href: string };
  faqs: [string, string][];
};

export const regionalShowGuides: Record<string, RegionalShowGuide> = {
  colorado: {
    slug: "colorado", name: "Colorado",
    title: "Colorado Drone Shows | Corporate & Destination Event Planning",
    description: "Planning a Colorado drone show? Compare conference and destination venue needs, creative scope, travel costs, and show timing with Las Vegas-based Vegas Drones.",
    heading: "Colorado drone shows for brands and destination events",
    intro: "A Denver product launch and a destination celebration call for different production plans. Start with what the audience should see, where they will watch, and how the finale fits the rest of the event. We travel from Las Vegas and quote the creative work and logistics around your Colorado venue.",
    audience: "For conference producers, brand teams, and destination-event planners considering Denver, Boulder, Colorado Springs, Fort Collins, or another Colorado location.",
    sections: [
      { title: "Conference finale or destination celebration?", paragraphs: [
        "For a conference, decide how guests will reach the viewing area after the main program. Include the walking route, expected audience arrival time, and the direction they will face. A sponsor logo that looks strong in artwork still needs to read clearly from that position.",
        "For a destination event, start with the property’s production access. Share photos of the proposed staging area, the route for crew vehicles, and any load-in windows. Tell us whether the site is level or sloping and identify nearby trees and structures. These details help separate an attractive backdrop from a workable show site."
      ] },
      { title: "Build the creative brief around one memorable reveal", paragraphs: [
        "Choose the moment you want guests to remember: a product silhouette, a company milestone, a sponsor reveal, or a personal message. Supply the original artwork and identify the person who can approve adaptations. We can then discuss the drone count and level of detail rather than selecting a fleet size before the visual goal is clear.",
        "If filming is part of the campaign, include the camera position in the brief. Audience and camera sightlines should be considered together. The proposal should distinguish the drone production from photography, sound, and other event services."
      ] },
      { title: "Put the show window and travel in the same proposal", paragraphs: [
        "Share the actual date and any alternate timing the venue can accommodate. Crew travel, setup access, site review, and creative approval all need to fit that schedule. For a destination property, include any accommodation or access constraints that could affect the production plan.",
        "Our advertised shows start from $8,000; that is not a fixed Colorado package price. Ask for a breakdown of show scope and travel, and discuss weather decisions and cancellation terms before committing. Venue conditions and operating limits determine whether the proposed show can proceed."
      ] }
    ],
    comparison: { heading: "Two Colorado event briefs, different priorities", columns: ["Planning choice", "Conference / brand launch", "Destination / private event"], rows: [
      ["First document", "Program schedule and audience route to the viewing area", "Property site plan and production access photos"],
      ["Creative approval", "Brand assets, sponsor hierarchy, and campaign approver", "Personal imagery, names, and the event’s creative contact"],
      ["Timing question", "When will the indoor program release the audience?", "What setup and show windows can the property accommodate?"],
      ["Budget question", "Which filming, music, and event services are separate?", "How are crew travel and destination logistics scoped?"]
    ] },
    brief: { title: "Send a Colorado production brief", items: ["Venue address and proposed date", "Conference program or destination-event timeline", "Viewing area and camera position, if filming", "Production access photos and load-in restrictions", "Logo files or personal imagery with an approval contact", "Budget range and alternate timing, if available"] },
    example: { title: "See what a brand-led brief can produce", location: "Portfolio example · Amazon Prime production", image: "/the-boys/butcher-filming.jpg", alt: "Audience filming a Billy Butcher formation from our Amazon Prime The Boys production", body: "Our 1,500-drone Amazon Prime The Boys production illustrates character detail and campaign messaging at a large scale. This is an example of our work, not a Colorado venue reference or a starting-price package.", href: "/blog/amazon-prime-the-boys-drone-show" },
    faqs: [
      ["Can you plan a show for a Colorado destination property?", "Send the exact property address, site photos, date, and access information. We will review the location and operating requirements before confirming feasibility. A scenic setting alone does not establish a suitable flight site."],
      ["Should we choose the drone count before designing the brand reveal?", "Start with the message, artwork, audience position, and budget. We can recommend a count once we understand the detail and scale you need. The 1,500-drone case study is a large production example, not a minimum requirement."],
      ["Does your Las Vegas travel offer apply in Colorado?", "No. The no-travel-fee offer is for Las Vegas shows. Colorado crew travel and event logistics are included in the scope of an individual proposal."],
      ["Can we confirm the finale before finalizing the conference schedule?", "Discuss the proposed show window with us while the schedule is still flexible. We need to review the venue, setup access, audience movement, availability, and operating requirements before confirming the production."]
    ]
  },
  "new-mexico": {
    slug: "new-mexico", name: "New Mexico",
    title: "New Mexico Drone Shows | Festival & Community Event Planning",
    description: "Build a New Mexico festival drone-show brief: community storytelling, sponsor approvals, audience layout, production timing, and travel pricing from Vegas Drones.",
    heading: "New Mexico drone shows with a story your community recognizes",
    intro: "For a festival or community celebration, the finale should feel like part of the event—not an unrelated logo in the sky. We help turn an approved theme, local identity, and sponsor brief into a proposed aerial sequence, with travel and site logistics scoped from our Las Vegas base.",
    audience: "A planning guide for organizers considering Albuquerque, Santa Fe, Las Cruces, Rio Rancho, and other New Mexico event locations.",
    sections: [
      { title: "Decide whose story the finale tells", paragraphs: [
        "Write down the purpose of the celebration before collecting formation ideas. Is the show marking an anniversary, thanking volunteers, celebrating a community, or closing a festival? Choose a few recognizable elements that support that purpose and identify who has authority to approve them.",
        "When a design uses community symbols, cultural artwork, or an organization’s identity, supply approved references and the appropriate review contact. We should not guess at the meaning or permission to use an image. A clear approval process is more useful than a long list of unreviewed concepts."
      ] },
      { title: "Give sponsors a defined place in the sequence", paragraphs: [
        "Set expectations for sponsor recognition before making promises about aerial detail. Collect vector artwork where available, preferred wording, and the order of recognition. Drone count and viewing distance affect how a design can be adapted; a complex sponsor graphic may need a simpler treatment.",
        "For a nonprofit or municipal event, identify the organizer who will consolidate feedback. One agreed creative brief helps avoid conflicting requests from sponsors, committees, and production vendors late in the schedule."
      ] },
      { title: "Connect the launch plan to the festival schedule", paragraphs: [
        "Send a site map showing stages, audience areas, roads, parking, and any proposed production space. Include the lighting and music schedule around the finale. If the event includes other aerial activities, flag them early so the proposed operations can be reviewed together.",
        "For a venue outside a city center, provide a precise address or map pin and practical crew access information. A remote location is not automatically unrestricted. We assess the proposed site and applicable operating requirements before confirming a show. Pricing starts from $8,000 for our advertised shows; a New Mexico proposal must also account for the actual creative scope, travel, and production logistics."
      ] }
    ],
    comparison: { heading: "Build a brief the whole event team can use", columns: ["Event role", "Bring to the brief", "Decision to settle early"], rows: [
      ["Organizer / committee", "Celebration theme and audience estimate", "Who gives final creative approval?"],
      ["Sponsor coordinator", "Approved logos and recognition priorities", "Which messages matter most if designs need simplifying?"],
      ["Site / production manager", "Stage, lighting, parking, and crowd layout", "Where can crew access and audience separation be evaluated?"],
      ["Program director", "Run of show and other aerial activities, if any", "What show window and alternate timing are available?"]
    ] },
    brief: { title: "Your New Mexico festival inquiry checklist", items: ["Event purpose, theme, and proposed date", "Venue address or map pin plus a draft site map", "Audience estimate and stage / lighting schedule", "Approved community imagery and sponsor artwork", "One contact for consolidated creative approval", "Budget range, travel expectations, and proposed show window"] },
    example: { title: "A town’s identity becomes the show", location: "Portfolio example · Pioche, Nevada", image: "/shows/pioche-labor-day/pioche.jpg", alt: "Drones spell Pioche during our Nevada community Labor Day production", body: "Our 155-drone Pioche Labor Day production combined town lettering and patriotic imagery for a community celebration. This Nevada example shows how an event’s identity can lead the creative brief; it is not a claim of a completed New Mexico show.", href: "/blog/pioche-labor-day-2026-drone-show" },
    faqs: [
      ["Can a New Mexico community group supply its own imagery?", "Yes. Send approved artwork and explain its meaning and intended use. Identify the appropriate approval contact, especially for community or cultural imagery. We will discuss how the designs can translate into formations."],
      ["How should we include several event sponsors?", "Start with the priority order and approved assets. We can discuss a coherent sequence and what can read clearly at the planned viewing distance. Avoid promising every sponsor a detailed formation before the creative scope is reviewed."],
      ["Can a drone show fit alongside other festival activities?", "Share the full program, including any other aerial activities. Site layout, timing, audience movement, and operating requirements must be reviewed together. Do not assume simultaneous activities are compatible."],
      ["Can we use $8,000 as the total New Mexico event budget?", "Treat that as our advertised show starting point, not a fixed traveling-production quote. Send the site, date, creative goals, and budget range so the proposal can account for travel and the event’s actual requirements."]
    ]
  },
  oregon: {
    slug: "oregon", name: "Oregon",
    title: "Oregon Drone Shows | Venue, Audience & Outdoor Event Planning",
    description: "Explore an Oregon drone-show plan for waterfront events, destination weddings, and festivals. Compare viewing layouts, weather decisions, travel, and creative scope.",
    heading: "Oregon drone shows planned around the guest experience",
    intro: "A waterfront festival, a garden reception, and a destination gathering each give guests a different view of the sky. Before choosing formations, decide where the audience will stand and how the finale will fit your venue. Vegas Drones travels from Las Vegas for Oregon events, subject to site review and availability.",
    audience: "For planners considering Portland, Salem, Eugene, Bend, Medford, or another Oregon location, this guide starts with the audience and works back to the production brief.",
    sections: [
      { title: "Choose the viewing area before the picture", paragraphs: [
        "At a waterfront event, mark the side from which guests will watch rather than treating the water as an assumed launch area. Include adjacent properties, public paths, and the proposed production area on the site plan. The view across an open space does not establish access to it or permission to operate there.",
        "For a garden reception or private property, provide photos from the guest area and identify trees, structures, and lighting that may affect the view. Decide whether guests will remain seated or move to a separate viewing spot. That choice influences the event timeline and the visual design."
      ] },
      { title: "Make the finale part of the reception or festival", paragraphs: [
        "For a wedding, choose the personal moment first: names, a meaningful image, or a closing message. Include the planner, photographer, and music contact in timing discussions so the reveal can work as one event moment. Ask what is included in the drone proposal and what your other vendors will provide.",
        "For a public festival, plan the transition from stage programming to the viewing area. Send the audience estimate, announcements plan, lighting schedule, and any nearby activities. A clear viewing plan is more useful than simply requesting the largest possible show."
      ] },
      { title: "Agree on the weather decision before guests arrive", paragraphs: [
        "Discuss the proposed show window, alternate timing, and the contact who can relay an operational decision to vendors and guests. Wind, precipitation, visibility, and equipment operating limits can affect flight. A drone finale should not be treated as a guaranteed replacement for another weather-affected activity.",
        "Ask how postponement or cancellation is handled in the written agreement. Our advertised shows start from $8,000, while an Oregon proposal depends on the creative scope, venue, crew travel, and schedule. The no-travel-fee offer for Las Vegas does not apply to Oregon events."
      ] }
    ],
    comparison: { heading: "Match the planning questions to your Oregon venue", columns: ["Setting", "First question", "Helpful material to send"], rows: [
      ["Waterfront event", "Which bank or side will the audience watch from?", "Viewing direction, property boundaries, and public paths"],
      ["Garden / private reception", "Will guests stay seated or move for the finale?", "Guest-area photos, trees, structures, and lighting layout"],
      ["Public festival", "How does the stage program transition into the show?", "Run of show, announcements plan, and audience estimate"],
      ["Destination gathering", "What production access and timing can the property provide?", "Load-in windows, crew access details, and venue contact"]
    ] },
    brief: { title: "Prepare your Oregon venue review", items: ["Exact venue and proposed event date", "Photos from the guest viewing area", "Site plan showing adjacent paths and property boundaries", "Reception or festival timeline and lighting / music contacts", "Creative priorities and budget range", "Alternate timing and the event’s decision contact"] },
    example: { title: "Personal imagery for a shared event moment", location: "Portfolio example · the INDUSTRIAL, Las Vegas", image: "/shows/college-of-american-pathologists/pathology-heart.jpg", alt: "A heart surrounding Pathology lettering during our CAP Foundation show in Las Vegas", body: "Our CAP Foundation production used 150 drones to put the organization’s identity at the center of its gathering. This Las Vegas example illustrates purposeful imagery for an audience; it is not footage from an Oregon venue.", href: "/blog/college-of-american-pathologists-drone-show-las-vegas" },
    faqs: [
      ["Does an Oregon waterfront venue automatically work for drones?", "No. Send the audience position, proposed operations area, property information, and exact address. Open water or an unobstructed skyline alone does not confirm launch access or flight feasibility."],
      ["Can the drone show be our wedding send-off?", "That can be a creative goal. Share the reception timeline and proposed viewing area so we can review feasibility and coordinate the planned moment with your event team before confirming it."],
      ["What if the weather changes on the event day?", "Flight depends on operating conditions. Before booking, discuss the decision process, any alternate show window, vendor communications, and the postponement or cancellation terms in your agreement."],
      ["Do you have an Oregon office?", "We are based in Las Vegas and travel for Oregon events. Your proposal will account for crew travel and production logistics; we do not represent these locations as local offices or preapproved flight sites."]
    ]
  }
};
