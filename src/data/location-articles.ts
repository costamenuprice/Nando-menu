// Researched branch articles (owner's local SEO prompt, 2026-12-11). A branch listed here shows this
// article instead of the generated copy from location-copy.ts. Rules: intro 48 to 50 words; 10 H2s
// of 50 to 55 words; 3 FAQs of 50 to 55 words; sentences 10 to 15 words; no dashes; only facts
// checked against official or authoritative sources (sources listed per branch).
import type { ItemCopy } from './item-copy/types';

export interface LocationArticle extends ItemCopy {
  h1: string;
  title: string;
  sources: string[];
}

export const LOCATION_ARTICLES: Record<string, LocationArticle> = {
  'baker-street': {
    h1: "Nando's Baker Street | Address, Opening Times and Directions",
    title: "Nando's Baker Street | Address, Opening Times and Directions",
    keyword: "Nando's Baker Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurant/baker-street',
      'https://ratings.food.gov.uk/api/download-data/xml/establishments/413280',
      'https://historicengland.org.uk/listing/the-list/list-entry/1217884',
      'https://tfl.gov.uk/bus/stop/490000011ZZ/baker-street-station?lineId=113',
      'https://bustimes.org/localities/baker-street-london',
      'https://www.ncp.co.uk/find-a-car-park/car-parks/london-marylebone-road1',
      'https://tfl.gov.uk/modes/driving/congestion-charge/congestion-charge-zone',
      'https://deliveroo.co.uk/menu/London/marylebone/nandos-baker-st',
    ],
    intro: `Planning a Marylebone meal gets confusing when hours, routes and parking change. Bank holiday times and busy central London streets make planning a visit harder. This Nando's Baker Street guide gathers the checked address, hours and travel details. Read on for buses, parking and nearby branches before you set off.`,
    sections: [
      {
        h: "Where Is Nando's Baker Street? Address, Postcode and Map",
        p: [
          `The restaurant sits at 113 Baker Street in Marylebone, central London, postcode W1U 6RS. It occupies part of a listed terrace at 105 to 115 Baker Street.`,
          `Baker Street runs south from Regent's Park, and this stretch lies below Marylebone Road. Use the street map above for turn by turn directions on your phone.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '113 Baker Street, Marylebone, London'],
            ['Postcode', 'W1U 6RS'],
            ['Phone', '020 3075 1044'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Baker Street",
        p: [
          `Deliveroo lists this branch for delivery under its Marylebone restaurant pages. Delivery areas and fees depend on your address, so enter your postcode in the app.`,
          `Check dishes and prices on our [Nando's menu](/) before ordering collection online. The restaurant takes cash, debit cards and credit cards when you pay in person.`,
        ],
      },
      {
        h: "Walking to Nando's Baker Street from Baker Street Station",
        p: [
          `The official branch page puts Baker Street station about two minutes away on foot. That station serves the Bakerloo, Circle, Hammersmith and City, Jubilee and Metropolitan lines.`,
          `Marylebone station, with Chiltern Railways trains, is listed as about five minutes away. Follow the map link above if you are unsure which exit to use.`,
        ],
      },
      {
        h: 'Bus Routes and Stops Near Baker Street Station',
        p: [
          `Several bus routes stop at Baker Street Station, a short walk from the restaurant. Stops can close during roadworks, so check the TfL Go app before travelling.`,
          `Route 2 links Marylebone with Victoria and Brixton from nearby Dorset Street stops. Night buses N27, N74 and N113 also call here, useful after a late meal.`,
        ],
        table: {
          head: ['Stop', 'Day routes', 'Heading towards'],
          rows: [
            ['Baker Street Station (Stop C)', '13, 113, 139, 189, 274', '113 Edgware, 139 Golders Green, 189 Brent Cross, 274 Angel'],
            ['Baker Street Station (Stop D)', '18, 27, 74', '18 Euston, 27 Chalk Farm, 74 ends at Baker Street'],
            ['Dorset Street (Stop G)', '2', 'Victoria, Brixton and West Norwood'],
          ],
        },
      },
      {
        h: 'Driving to Baker Street and Charges to Check',
        p: [
          `The restaurant lies close to Marylebone Road, which forms part of the Congestion Charge boundary. Enter W1U 6RS into the TfL zone checker to see whether charges apply.`,
          `The Ultra Low Emission Zone covers every London borough, so check your vehicle first. Driving times vary widely in central London, so check live traffic before leaving.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Baker Street",
        p: [
          `We found no parking listed for the restaurant itself, so use a public car park. Chiltern Street car park, postcode W1U 5AA, holds Park Mark safer parking accreditation.`,
          `NCP Marylebone Road opens 24 hours and lists one hour at £10. Prices and opening hours change, so confirm them on each operator's website first.`,
        ],
        table: {
          head: ['Car park', 'What to know'],
          rows: [
            ['Chiltern Street car park (W1U 5AA)', 'Park Mark accredited, listed as open 24 hours on weekdays'],
            ['NCP London Marylebone Road', 'Open 24 hours, pay by the NCP app, £10 for one hour when checked'],
            ['Q-Park Marylebone', 'Open air car park with no height limit'],
            ['Q-Park Harley Street', 'Underground car park near Baker Street tube'],
          ],
        },
      },
      {
        h: "Halal Chicken at Nando's Baker Street",
        p: [
          `This branch appears on the official Nando's list of restaurants serving halal chicken. Halal status covers the chicken, and the restaurant still sells alcohol.`,
          `The official list has more than 100 UK branches, so recheck it before visiting. Our [halal guide](/is-nandos-halal/) explains what halal means at this chain in more detail.`,
        ],
      },
      {
        h: 'Opening Times on Weekdays, Weekends and Bank Holidays',
        p: [
          `These times come from the official Nando's listing we checked on 29 November 2026. The latest finish is 10:30pm, from Wednesday to Friday each week.`,
          `Saturday starts later, with the doors opening at noon rather than 11am. Bank holiday and Christmas hours can differ, so check the official page first.`,
        ],
        table: {
          head: ['Day', 'Opening times'],
          rows: [
            ['Monday', '11am to 10pm'],
            ['Tuesday', '11am to 10pm'],
            ['Wednesday', '11am to 10:30pm'],
            ['Thursday', '11am to 10:30pm'],
            ['Friday', '11am to 10:30pm'],
            ['Saturday', '12pm to 10pm'],
            ['Sunday', '11am to 10pm'],
          ],
        },
      },
      {
        h: 'How to Contact the Baker Street Branch',
        p: [
          `Call the restaurant on 020 3075 1044 with questions about collection orders or hours. Callers from outside the UK should dial +44 20 3075 1044 instead.`,
          `For allergy questions, speak to staff before ordering and read our [allergen menu](/allergen-menu/). The official branch page is the best place to confirm today's service.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Baker Street",
        p: [
          `Marble Arch is the closest alternative, about half a mile away on Edgware Road. St Christopher's Place and Great Portland Street are each roughly 0.6 miles away.`,
          `These distances are straight line figures, so walking routes will be slightly longer. Before leaving home, check the official page or choose another from our [locations page](/locations/).`,
        ],
        table: {
          head: ['Branch', 'Distance', 'Address'],
          rows: [
            ['[Marble Arch](/locations/marble-arch/)', '0.5 miles', '68 to 74 Edgware Road, W2 2EG'],
            ["[St Christopher's Place](/locations/st-christophers-place/)", '0.6 miles', '16 to 18 James Street, W1U 1EG'],
            ['[Great Portland Street](/locations/great-portland-street/)', '0.6 miles', '190 Great Portland Street, W1W 5QZ'],
            ['[Paddington](/locations/paddington/)', '0.9 miles', '26 Spring Street, W2 1JA'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Which station is closest to Nando's Baker Street and how long is the walk?",
        a: `Baker Street Underground station is closest, about two minutes away on foot. Wheelchair users should check step-free options in the TfL Go app before travelling. The Jubilee line links the station directly with Bond Street, Westminster and London Bridge. The Metropolitan line also brings riders in from Harrow on the Hill and Wembley Park.`,
      },
      {
        q: "Where can I park near Nando's Baker Street?",
        a: `Public car parks run by NCP and Q-Park are the main options nearby. Q-Park Marylebone is open air, so it suits taller vehicles with no height limit. Q-Park Harley Street is underground, around five minutes' walk from Baker Street tube. Booking apps such as JustPark also list private spaces around the Baker Street area.`,
      },
      {
        q: "What food hygiene rating does Nando's Baker Street have?",
        a: `The branch holds a food hygiene rating of 5, the top FSA score. That rating followed an inspection on 8 November 2023, according to the official record. The record covers both the ground floor and the basement of 113 Baker Street. Search the FSA ratings website to see if a newer inspection has been published.`,
      },
    ],
  },

  'aberdeen-belmont-street': {
    h1: "Nando's Aberdeen Belmont Street | Address, Opening Times and Directions",
    title: "Nando's Aberdeen Belmont Street | Address, Opening Times and Directions",
    keyword: "Nando's Aberdeen Belmont Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/aberdeen-belmont-street',
      'https://ratings.food.gov.uk/api/download-data/xml/establishments/592604',
      'https://en.wikipedia.org/wiki/The_Academy_Shopping_Centre',
      'https://www.q-park.co.uk/parking/aberdeen/q-park-trinity-centre',
      'https://trinityaberdeen.co.uk/parking',
      'https://unionsquareaberdeen.com/visit/parking',
      'https://aberdeencity.gov.uk/node/5839',
      'https://deliveroo.co.uk/menu/Aberdeen/central-aberdeen/nandos-aberdeen-belmont',
    ],
    intro: `Finding a central Aberdeen table gets harder when hours and parking details change. City centre traffic and the Low Emission Zone add extra planning for drivers. This Nando's Aberdeen Belmont Street guide gathers the checked address, hours and routes. Read on for parking, trains and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Aberdeen Belmont Street? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 10 of The Academy on Belmont Street, Aberdeen. Enter the postcode AB10 1LB into your sat nav or taxi app.`,
          `The Academy shopping centre stands on the corner of Belmont Street and Schoolhill. Belmont Street runs north from Union Street, and the map above shows the route.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 10, The Academy, Belmont Street, Aberdeen'],
            ['Postcode', 'AB10 1LB'],
            ['Phone', '01224 625589'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Aberdeen Belmont Street",
        p: [
          `The official Nando's listing shows eat in, collection and delivery at this branch. Deliveroo lists the restaurant under its central Aberdeen pages for home delivery.`,
          `Delivery areas and fees depend on your address, so enter your postcode first. Compare dishes, calories and prices on our [Nando's menu guide](/) before you order.`,
        ],
      },
      {
        h: 'Walking From Aberdeen Station to Belmont Street',
        p: [
          `The official branch page puts Aberdeen railway station about seven minutes away on foot. Aberdeen bus station sits beside it and is listed as ten minutes away.`,
          `Both stations sit on Guild Street, next to the Union Square shopping centre. Head up to Union Street, then turn onto Belmont Street using the map.`,
        ],
      },
      {
        h: 'Getting to Belmont Street by Bus in Aberdeen',
        p: [
          `First Aberdeen buses use numbered stops along Union Street, close to Belmont Street. Regional coaches and buses arrive at the bus station on Guild Street instead.`,
          `Traveline Scotland and the First Bus app both plan journeys across Aberdeen. Check your stop before travelling, as city centre roadworks can move services.`,
        ],
      },
      {
        h: 'Driving Into Aberdeen City Centre and the Low Emission Zone',
        p: [
          `Aberdeen City Council has enforced a Low Emission Zone in the centre since June 2024. The zone takes in Union Street and the streets that adjoin it.`,
          `Belmont Street joins Union Street, so check your vehicle before driving close by. Blue Badge holders can apply for an exemption through the council LEZ pages.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Aberdeen Belmont Street",
        p: [
          `The official branch page names the Trinity Centre car park, about four minutes away. It holds around 397 spaces, including ten disabled bays, with a 1.88m height limit.`,
          `Listed hours end at 6:30pm most days, so check before an evening meal. Union Square also offers paid parking around the clock, with about 1,200 spaces.`,
        ],
      },
      {
        h: "Is Nando's Aberdeen Belmont Street Halal? What to Check",
        p: [
          `This branch is not on the halal list we keep on this site. Nando's publishes a longer official list, and it changes from time to time.`,
          `Check nandos.co.uk/halal for the current position before you visit or order. You can also ask staff directly by calling the restaurant on 01224 625589.`,
        ],
      },
      {
        h: 'Opening Times on Weekdays, Weekends and Bank Holidays',
        p: [
          `Monday and Tuesday hours run from 11am to 10pm at this branch. Wednesday to Friday hours stretch later, from 11am until 10:30pm each night.`,
          `Saturday and Sunday opening runs from 11am to 10pm, as checked in November 2026. Festive dates differ, so check the official page before Christmas and New Year.`,
        ],
      },
      {
        h: 'How to Contact the Belmont Street Branch',
        p: [
          `Call the restaurant on 01224 625589 for questions about your visit or order. The phone number appears on the official Nando's page for this branch.`,
          `For allergen questions, ask staff in person and read the official allergen guide. Have your order details ready if you are calling about a collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Aberdeen Belmont Street",
        p: [
          `[Aberdeen Union Square](/locations/aberdeen-union-square/) is the closest alternative, about 0.2 miles away in a straight line. Beyond Aberdeen, the next branches are in Dundee, nearly 58 miles to the south.`,
          `Dundee Camperdown sits about 57.7 miles away, with Dundee Nethergate just beyond it. St Andrews is about 61.6 miles away, so plan ahead for longer trips.`,
        ],
      },
    ],
    faqs: [
      {
        q: "How far is Nando's Aberdeen Belmont Street from the train station?",
        a: `The official branch page lists a walk of about seven minutes from Aberdeen station. The station sits on Guild Street, beside the Union Square shopping centre. Walk up towards Union Street, then follow Belmont Street north to The Academy. Buses arriving at the bus station face a slightly longer walk of ten minutes.`,
      },
      {
        q: 'Is there parking at The Academy shopping centre?',
        a: `The Academy has no car park of its own, according to public listings. The nearest option named by Nando's is the Trinity Centre car park. Union Square offers a larger car park that stays open around the clock. Compare charges on each operator's website, since prices change during the year.`,
      },
      {
        q: "What food hygiene result does Nando's Aberdeen Belmont Street have?",
        a: `Scotland uses the Food Hygiene Information Scheme, which gives a Pass or Improvement Required. The latest record we found shows a Pass after an inspection on 5 March 2024. Inspections happen on a regular cycle, so newer results may appear later. Search the FSA ratings website for the branch to see the current result.`,
      },
    ],
  },

  'aberdeen-union-square': {
    h1: "Nando's Aberdeen Union Square | Address, Opening Times and Directions",
    title: "Nando's Aberdeen Union Square | Address, Opening Times and Directions",
    keyword: "Nando's Aberdeen Union Square",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/aberdeen-union-square',
      'https://unionsquareaberdeen.com/visit/parking',
      'https://www.accessable.co.uk/venues/union-square-multi-storey-car-park',
      'https://www.euansguide.com/venues/nandos-aberdeen-15506',
      'https://www.aberdeencity.gov.uk/services/roads-transport-and-parking/parking/find-a-car-park',
      'https://aberdeencity.gov.uk/node/5839',
    ],
    intro: `Shoppers and rail travellers often want a quick meal close to Aberdeen station. Busy car parks and changing hours can make planning that visit harder. This Nando's Aberdeen Union Square guide covers the checked address, hours and parking. Read on for trains, buses and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Aberdeen Union Square? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit FS17 inside Union Square on Guild Street, Aberdeen. Use the postcode AB11 5RG when you enter the centre in a sat nav.`,
          `Union Square is the large shopping centre beside Aberdeen railway and bus stations. The street map above shows the centre and the roads that lead to it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit FS17, Union Square, Guild Street, Aberdeen'],
            ['Postcode', 'AB11 5RG'],
            ['Phone', '01224 581959'],
          ],
        },
      },
      {
        h: 'Ordering Collection and Delivery Near Union Square',
        p: [
          `Nando's takes collection orders through its own website and app at many branches. Check that this restaurant appears in the app before you place an order.`,
          `Delivery apps cover parts of Aberdeen, and fees depend on your exact address. Browse our [full menu with prices](/) first to plan what you want.`,
        ],
      },
      {
        h: 'Walking From Aberdeen Railway Station to Union Square',
        p: [
          `The official branch page puts Aberdeen railway station about one minute away on foot. Access guides describe step free access from the station concourse into the centre.`,
          `Follow the centre signs from the station entrance to reach the restaurant unit. Trains arrive here from Edinburgh, Glasgow, Inverness and the wider Scottish network.`,
        ],
      },
      {
        h: "Bus Station Links Beside Nando's Aberdeen Union Square",
        p: [
          `Aberdeen bus station sits next to Union Square on Guild Street. The centre offers a covered interchange between the bus station and the shops.`,
          `Regional and long distance coaches use the bus station throughout the day. City buses also stop within about 150 metres of the centre, according to the council.`,
        ],
      },
      {
        h: 'Driving to Union Square and the Low Emission Zone',
        p: [
          `Aberdeen has enforced a city centre Low Emission Zone since 1 June 2024. The zone covers Union Street and nearby streets in the heart of the city.`,
          `Check whether your route to Guild Street crosses the zone before setting off. The council website explains which vehicles meet the rules and how penalties work.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Aberdeen Union Square",
        p: [
          `The branch page mentions paid parking at Union Square open 24 hours a day. The centre lists 1,200 spaces, with 54 disabled bays on two levels.`,
          `Access the multi storey from Palmerston Road or Market Street, with a 2.3m height limit. One visitor review notes the restaurant sits across the centre from the car park.`,
        ],
      },
      {
        h: "Is Nando's Aberdeen Union Square Halal? What to Check",
        p: [
          `This restaurant does not appear on the halal list we publish on this site. Nando's keeps its own longer official list, which it updates from time to time.`,
          `Visit nandos.co.uk/halal to confirm the current status for this branch. Staff on 01224 581959 can also answer your questions before you travel.`,
        ],
      },
      {
        h: 'Union Square Opening Times on Weekdays and Weekends',
        p: [
          `Monday to Thursday opening starts at 11:30am, a little later than at Belmont Street. Monday and Tuesday close at 10pm, while Wednesday and Thursday run until 10:30pm.`,
          `Friday runs from 11am to 10:30pm, and Saturday runs from 11am to 10pm. Sunday hours are 11:30am to 10pm, based on the official listing from November 2026.`,
        ],
      },
      {
        h: 'How to Contact the Union Square Branch',
        p: [
          `The phone number for this branch is 01224 581959, listed on the official page. Call ahead with questions about large groups, collection orders or accessibility needs.`,
          `Union Square centre staff can help with car park or entrance questions. Keep your receipt handy if you call about an order you already collected.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Aberdeen Union Square",
        p: [
          `[Aberdeen Belmont Street](/locations/aberdeen-belmont-street/) is the nearest alternative, about 0.2 miles from here. Distances are straight line figures, so road and walking routes run longer.`,
          `The next options are in Dundee, with Camperdown about 57.6 miles to the south. Dundee Nethergate is about 57.7 miles away, and St Andrews about 61.5 miles.`,
        ],
      },
    ],
    faqs: [
      {
        q: "How close is Nando's Aberdeen Union Square to the train station?",
        a: `The official branch page lists Aberdeen railway station as about one minute away. Union Square connects directly to the station concourse with step free access. The bus station also sits beside the centre on Guild Street. That makes the branch a handy stop before or after a long train journey.`,
      },
      {
        q: 'Is parking at Union Square open late?',
        a: `The branch page describes paid parking at Union Square as open 24 hours. The centre lists 2.3m as the height limit for its multi storey car park. Disabled bays sit on the surface car park and on level one. Check current charges on the Union Square website before you arrive.`,
      },
      {
        q: 'Are opening hours the same at both Aberdeen branches?',
        a: `Not quite, as Union Square opens at 11:30am on most days. Belmont Street opens at 11am every day of the week. Both branches close at 10:30pm on Wednesday, Thursday and Friday. On other days, both branches close at 10pm, so plan late meals. Check the official pages before bank holidays, when hours can change.`,
      },
    ],
  },

  addlestone: {
    h1: "Nando's Addlestone | Address, Opening Times and Directions",
    title: "Nando's Addlestone | Address, Opening Times and Directions",
    keyword: "Nando's Addlestone",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/addlestone',
      'https://www.runnymede.gov.uk/downloads/file/1525/rmtcus-volume-c',
      'https://www.runnymede.gov.uk/news/article/8/four-new-businesses-choose-addlestone-s-shopping-centre',
      'https://www.runnymede.gov.uk/directory-record/5/aviator-park-addlestone',
      'https://apcoa.co.uk/parking-in/addlestone/addlestone-station',
      'https://www.surreycc.gov.uk/__data/assets/pdf_file/0019/10828/Addlestone-where-to-board-your-bus-map-2022.pdf',
    ],
    intro: `Finding a meal near Addlestone station gets harder when car park details keep changing. Shoppers, cinema goers and hotel guests all share the same town centre site. This Nando's Addlestone guide covers the checked address, opening hours and parking. Read on for trains, buses and the closest branches too.`,
    sections: [
      {
        h: "Where Is Nando's Addlestone? Address, Postcode and Map",
        p: [
          `The restaurant sits in the Addlestone One development on Station Road, Addlestone. Use the postcode KT15 2GN for sat nav, taxis and delivery drivers.`,
          `Addlestone One also holds a Waitrose, a Premier Inn and The Light Cinema. The street map above shows Station Road and the roads around the development.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Addlestone One, Station Road, Addlestone, Surrey'],
            ['Postcode', 'KT15 2GN'],
            ['Phone', '01932 505096'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Addlestone",
        p: [
          `Nando's offers collection orders through its website and app at many branches. Open the app and search Addlestone to see what this restaurant offers.`,
          `Delivery apps may cover the surrounding area, with fees based on your exact postcode. Look through our [Nando's UK menu](/) to compare dishes and prices first.`,
        ],
      },
      {
        h: 'Arriving by Train at Addlestone Station',
        p: [
          `Addlestone station also sits on Station Road, the same road as the development. South Western Railway trains call here on the line between Weybridge and Virginia Water.`,
          `Use the map above to plan the walk from the station exit. Check train times and any engineering works with National Rail before you travel.`,
        ],
      },
      {
        h: 'Bus Travel Around Addlestone Town Centre',
        p: [
          `Surrey County Council publishes a where to board map for buses in Addlestone. The map shows each stop in the town centre and the routes that use it.`,
          `Traveline also plans bus journeys and can be reached through its website. Check the latest timetable before travelling, as Surrey routes change over time.`,
        ],
      },
      {
        h: 'Driving to Addlestone One and Charges to Check',
        p: [
          `Addlestone lies in Surrey, outside the London boroughs that form the ULEZ area. Drivers coming through London still need to check their route for charges.`,
          `Use the car park postcode KT15 2GQ for the Addlestone One multi storey. Once you reach the town centre, follow signs for Station Road and Addlestone One.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Addlestone",
        p: [
          `Addlestone One has a multi storey car park with just over 300 bays. Around 50 more bays sit beside the Waitrose store on the same site.`,
          `Blue Badge holders can use designated bays inside the multi storey car park. Charges were not confirmed for this guide, so check signs when you arrive.`,
        ],
      },
      {
        h: "Is Nando's Addlestone Halal? What to Check Before Visiting",
        p: [
          `This branch is not included on the halal list published on our site. Nando's runs a longer official list, so our list is not the full picture.`,
          `Go to nandos.co.uk/halal to see the current status for the Addlestone branch. You can also call 01932 505096 and ask the team there directly.`,
        ],
      },
      {
        h: 'Addlestone Opening Times on Weekdays and Weekends',
        p: [
          `Every day starts at 11:30am at this branch, based on the official listing. Monday and Tuesday close at 10pm, so plan early evening meals on those days.`,
          `Wednesday to Friday run later, with the restaurant open until 10:30pm. Saturday and Sunday close at 10pm, as checked on 29 November 2026.`,
        ],
      },
      {
        h: 'How to Contact the Addlestone Branch',
        p: [
          `Call 01932 505096 to reach the team at the Addlestone One restaurant. The number comes from the official Nando's restaurant page for this branch.`,
          `Ask about allergens in person too, since recipes and suppliers can change. For cinema plans, call ahead if you need to eat before a set time.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Addlestone",
        p: [
          `[Walton Thames](/locations/walton-thames/) is the closest alternative, about 3.1 miles away in a straight line. Staines sits about 4.5 miles away, inside the Two Rivers shopping area.`,
          `Woking is about 4.6 miles away on Chertsey Road in the town centre. Cobham Services is about 5.9 miles away, at M25 junctions 9 and 10.`,
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get to Nando's Addlestone by train?",
        a: `Take a South Western Railway train to Addlestone station on the Chertsey line. The station sits on Station Road, the same road as Addlestone One. Use the map on this page to follow the walking route from there. Check National Rail for train times and any planned engineering works first.`,
      },
      {
        q: 'Is there free parking at Addlestone One?',
        a: `Parking charges at Addlestone One were not confirmed when this guide was written. Station Road also has a small council car park called Aviator Park. Aviator Park has 15 marked bays, including one bay for disabled drivers. Read the tariff signs at each car park entrance before you leave your car.`,
      },
      {
        q: "What else is at Addlestone One besides Nando's?",
        a: `Addlestone One includes a Waitrose store, a Premier Inn hotel and The Light Cinema. The cinema has six screens, and the Premier Inn hotel has 101 bedrooms. The scheme also delivered 213 homes alongside its shops and restaurants. Shop tenants change over time, so check current listings before planning a trip.`,
      },
    ],
  },
};

// Batch files (one per writer, so parallel work never edits the same file).
import { ARTICLES as B0 } from './location-articles/batch-0';
import { ARTICLES as B1 } from './location-articles/batch-1';
import { ARTICLES as B2 } from './location-articles/batch-2';
import { ARTICLES as B3 } from './location-articles/batch-3';
import { ARTICLES as B4 } from './location-articles/batch-4';
import { ARTICLES as B5 } from './location-articles/batch-5';
import { ARTICLES as B6 } from './location-articles/batch-6';
Object.assign(LOCATION_ARTICLES, B0, B1, B2, B3, B4, B5, B6);

// The rollout was stopped on 2026-12-11 at the owner's request. Articles that failed the checker
// (unfinished or sharing a sentence with another branch) are skipped, so those branches keep their
// generated copy from location-copy.ts.
export const SKIPPED_ARTICLES: string[] = ['balham', 'basildon-east-square', 'bath-vaults', 'battersea-power-station', 'bayswater', 'bedford-interchange-retail-park', 'bridgwater', 'brighton-duke-street', 'brighton-london-road', 'brighton-marina', 'bristol-abbey-wood', 'clapham-northcote-road', 'clink-street', 'clydebank', 'colchester', 'coleraine', 'coventry-showcase', 'dundee-nethergate', 'edinburgh-straiton-park', 'elephant-castle', 'eltham', 'greenwich-cutty-sark', 'harrow-st-george', 'hartlepool', 'hereford', 'hounslow', 'hove', 'huntingdon', 'inverness', 'kidderminster', 'leeds-cardigan-fields', 'nantgarw', 'newcastle-central', 'newcastle-eldon-square', 'newcastle-kingston-park', 'northampton', 'northampton-sixfields', 'norwich-riverside', 'notting-hill', 'nottingham-showcase', 'old-street', 'oldham-old-town-hall', 'plymouth-drake-circus-barcode', 'reading-oracle-centre', 'st-helens', 'stafford', 'stanmore', 'stevenage', 'stevenage-roaring-meg', 'stirling', 'stockton-heath', 'stoke-newington', 'sunderland', 'sutton-coldfield', 'sutton-high-street', 'sutton-oldfields-road', 'swansea-city-gates', 'swansea-fforestfach-retail-park', 'swansea-morfa-retail-park', 'sydenham', 'talbot-green', 'telford', 'victoria-cardinal-place', 'walkden', 'walton-thames', 'watford-garston', 'westfield-london', 'weston-super-mare', 'wood-green', 'worcester', 'worcester-park', 'worthing', 'wrexham', 'yeovil'];
for (const s of SKIPPED_ARTICLES) delete LOCATION_ARTICLES[s];
