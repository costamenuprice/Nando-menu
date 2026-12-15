// Batch 2: researched branch articles (rules in src/data/location-articles.ts).
import type { LocationArticle } from '../location-articles';

export const ARTICLES: Record<string, LocationArticle> = {
  'cheshire-oaks': {
    h1: "Nando's Cheshire Oaks | Address, Opening Times and Directions",
    title: "Nando's Cheshire Oaks | Address, Opening Times and Directions",
    keyword: "Nando's Cheshire Oaks",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurant/cheshire-oaks',
      'https://www.accessable.co.uk/cheshire-west-and-chester-council/cheshire-west-and-chester/access-guides/nando-s',
      'https://www.wuth.nhs.uk/media/30842/cheshire-oaks-site-map-showing-breast-screening-mobile-unit.pdf',
      'https://www.yourparkingspace.co.uk/ellesmere-port/cheshire-oaks-parking',
    ],
    intro: `Outlet shopping days at Cheshire Oaks often end with hungry legs. This Nando's Cheshire Oaks guide covers the Coliseum Way address and opening hours. It also explains buses, the nearest railway station and parking around the leisure park. Sunday closing comes at 6pm, so plan late shopping trips with care.`,
    sections: [
      {
        h: "Where Is Nando's Cheshire Oaks? Address, Postcode and Map",
        p: [
          `The restaurant sits on Coliseum Way within the Cheshire Oaks shopping area. Enter CH65 9HD in your sat nav rather than the outlet village postcode.`,
          `One access guide places the leisure park about a mile south of Ellesmere Port. The street map above shows Coliseum Way and the outlet village around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Cheshire Oaks Outlet Village, Coliseum Way, Ellesmere Port'],
            ['Postcode', 'CH65 9HD'],
            ['Phone', '0151 355 7198'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Cheshire Oaks",
        p: [
          `Collection orders for Cheshire Oaks can usually be placed through the Nando's app. Pick the Ellesmere Port restaurant in the app to see today's collection options.`,
          `Delivery partners may cover homes near Ellesmere Port, with fees set by postcode. Compare dishes first on our [menu prices for Ellesmere Port diners](/) page.`,
        ],
      },
      {
        h: 'Getting to Cheshire Oaks by Train From Ellesmere Port',
        p: [
          `Ellesmere Port station is named as the nearest mainline station for this restaurant. The leisure park sits roughly a mile south of the Ellesmere Port town centre.`,
          `Walking from the station takes longer than a quick stroll, so allow extra time. Check National Rail for Ellesmere Port train times before you leave home.`,
        ],
      },
      {
        h: 'Bus Routes Serving Cheshire Oaks and Coliseum Way',
        p: [
          `An access guide reports a bus stop within 150 metres of the Coliseum Way restaurant. Stagecoach routes 1, 2 and X1 link Ellesmere Port with the wider Cheshire Oaks area.`,
          `Those route details come from an outlet site map rather than from Nando's. Check Traveline for current Cheshire Oaks timetables before any evening journey home.`,
        ],
      },
      {
        h: 'Driving to the Cheshire Oaks Restaurant on Coliseum Way',
        p: [
          `Drivers should use CH65 9HD, since the outlet village uses a different sat nav postcode. Several sources list CH65 9JJ for the outlet, which may lead elsewhere.`,
          `Weekend and holiday shopping peaks can slow traffic on roads around Cheshire Oaks. Allow a little extra time when arriving for a meal on busy Saturdays.`,
        ],
      },
      {
        h: 'Parking Near the Cheshire Oaks Branch',
        p: [
          `An access guide counts more than ten Blue Badge bays in the restaurant car park. The nearest of those bays sits about 39 metres from the main entrance.`,
          `One parking site says Cheshire Oaks Designer Outlet car parks are free for visitors. Check signs on arrival, as rules for the leisure park may differ.`,
        ],
      },
      {
        h: 'Is the Cheshire Oaks Branch on the Halal List',
        p: [
          `Cheshire Oaks is not among the branches on the halal list on this site. Nando's keeps a longer official list, which may include restaurants near Ellesmere Port.`,
          `Check nandos.co.uk/halal for the current position before visiting the Coliseum Way restaurant. You can also ring 0151 355 7198 and ask the Cheshire Oaks team directly.`,
        ],
      },
      {
        h: 'Cheshire Oaks Opening Times Through the Week',
        p: [
          `Monday and Tuesday hours run from 11am to 10pm at Cheshire Oaks. Wednesday, Thursday and Friday stay open half an hour later, until 10:30pm.`,
          `Saturday runs from 11am to 10pm, while Sunday closes early at 6pm. We checked these Ellesmere Port hours in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Cheshire Oaks Restaurant',
        p: [
          `Call 0151 355 7198 to reach the team at the Cheshire Oaks restaurant. Staff can answer questions about allergens, collection orders or a planned group visit.`,
          `Recipes and suppliers can change, so ask Coliseum Way staff about allergens each visit. Have your order number ready when calling about a Cheshire Oaks collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Cheshire Oaks",
        p: [
          `[Chester](/locations/chester/) on Bridge Street is about 5.3 miles away in a straight line. Speke New Mersey in Liverpool sits about 5.8 miles away in a straight line.`,
          `Bromborough on the Wirral is about 6.3 miles from the Coliseum Way site. Broughton Park, over the Welsh border near Chester, is about 7.7 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Cheshire Oaks for Nando\'s diners?',
        a: `A parking website states visitors can park free at the Cheshire Oaks outlet car parks. Blue Badge holders will find over ten marked bays close to the restaurant. The closest of those bays lies about 39 metres from the entrance door. Check posted signs on arrival, since rules for each car park can change.`,
      },
      {
        q: "Which postcode should I use for Nando's at Cheshire Oaks?",
        a: `Use CH65 9HD, the postcode Nando's gives for the Coliseum Way restaurant. Some sites list CH65 9JJ, but that code belongs to the Designer Outlet. Following the outlet code may take you to a different entrance from the restaurant. The street map on this page shows the restaurant location around Coliseum Way.`,
      },
      {
        q: 'What time does the Cheshire Oaks branch close on Sunday?',
        a: `The Cheshire Oaks branch closes at 6pm on Sunday after opening at 11am. That gives a seven hour window for a Sunday meal after outlet shopping. Wednesday to Friday evenings run latest, with closing at 10:30pm on each night. Check the official Nando's page before bank holidays at Ellesmere Port, when hours may change.`,
      },
    ],
  },

  'cheshunt-retail-park': {
    h1: "Nando's Cheshunt Retail Park | Address, Opening Times and Directions",
    title: "Nando's Cheshunt Retail Park | Address, Opening Times and Directions",
    keyword: "Nando's Cheshunt Retail Park",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/cheshunt-retail-park',
      'https://www.nandos.co.uk/explore/blog/new-opening-cheshunt',
      'https://en.parkopedia.co.uk/parking/building/tesco-hq-broxbourne/',
    ],
    intro: `A quick meal near the A10 is easier when you know where to park. This Nando's Cheshunt Retail Park guide covers the Brookfield Centre address and hours. It also explains parking, local buses and nearby branches around Waltham Cross. Sunday closes at 8pm, which suits early family dinners after shopping.`,
    sections: [
      {
        h: "Where Is Nando's Cheshunt Retail Park? Address, Postcode and Map",
        p: [
          `The restaurant sits in the Brookfield Centre at Waltham Cross, close to Cheshunt town. Nando's describes the site as inside Tesco Extra, just off the A10.`,
          `Use the postcode EN8 0TA when planning your route to Brookfield. The street map above shows the centre and the A10 running beside it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Brookfield Centre, Waltham Cross, Cheshunt'],
            ['Postcode', 'EN8 0TA'],
            ['Phone', '01992 661920'],
          ],
        },
      },
      {
        h: 'Delivery and Collection Around Brookfield Centre',
        p: [
          `Brookfield shoppers can order collection through the Nando's app or website. Choose the Cheshunt Retail Park restaurant to see which slots are open today.`,
          `Delivery apps may reach homes in Cheshunt and Waltham Cross, depending on postcode. Browse our [Nando's dish and price guide for Cheshunt](/) before you place an order.`,
        ],
      },
      {
        h: 'Reaching Brookfield Centre on Foot or by Train',
        p: [
          `We could not confirm a walking time from any station to the Brookfield restaurant. The centre sits beside the A10, so many visitors arrive by car or bus.`,
          `Use National Rail Enquiries to plan a train trip toward Cheshunt or Waltham Cross. A map app can then show the safest walking route to Brookfield Centre.`,
        ],
      },
      {
        h: 'Bus Services Stopping Near Brookfield Centre',
        p: [
          `Nando's says plenty of bus routes stop near the Cheshunt Retail Park restaurant. Its own opening notice does not name the routes or the closest stops.`,
          `Traveline and Hertfordshire bus pages list current services for the EN8 0TA area. Check evening times before a late meal, as frequencies often drop after dinner.`,
        ],
      },
      {
        h: 'Driving to Brookfield Centre Off the A10',
        p: [
          `Brookfield Centre lies just off the A10, the main road through Cheshunt and Waltham Cross. Enter EN8 0TA in your sat nav to reach the right entrance.`,
          `The A10 can get busy at peak times on weekdays and Saturday afternoons. Allow a few spare minutes if you have a collection time booked at Brookfield.`,
        ],
      },
      {
        h: 'Parking at Brookfield Centre in Cheshunt',
        p: [
          `Nando's mentions free 24 hour parking in its Cheshunt opening announcement for this branch. A parking directory lists about 1,700 spaces across the wider Brookfield Centre site.`,
          `That directory also mentions a free two hour stay, so time limits may apply. Read the car park signs at Brookfield before leaving your car for long.`,
        ],
      },
      {
        h: 'Halal Status for the Cheshunt Retail Park Branch',
        p: [
          `The Brookfield Centre restaurant is not part of the halal list on this site. Nando's runs a longer official list that may cover other Hertfordshire branches too.`,
          `Visit nandos.co.uk/halal for the current position at the Cheshunt Retail Park site. The team on 01992 661920 can also answer questions before you travel.`,
        ],
      },
      {
        h: 'Cheshunt Retail Park Opening Times by Day',
        p: [
          `Monday and Tuesday opening runs from 11am to 10pm at Brookfield Centre. Wednesday to Friday trading continues a little later, closing at 10:30pm each evening.`,
          `Saturday hours are 11am to 10pm, and Sunday runs from 11am until 8pm. These Cheshunt hours were checked in November 2026, so confirm holiday dates online.`,
        ],
      },
      {
        h: 'Contact Details for the Brookfield Centre Restaurant',
        p: [
          `Phone 01992 661920 to speak with the Cheshunt Retail Park team about your visit. That number appears on the official Nando's page for the Brookfield restaurant.`,
          `Allergen questions are best raised with Brookfield staff on the day you eat. Keep your confirmation handy when you ring about a Waltham Cross collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Cheshunt",
        p: [
          `[Enfield Retail Park](/locations/enfield-retail-park/) on Crown Road is about 4.5 miles away in a straight line. Enfield Town sits about 4.9 miles south of Brookfield Centre.`,
          `Loughton on Station Road is roughly 6.3 miles from the Cheshunt restaurant. Harlow in The Water Gardens is about 6.6 miles away to the north east.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Brookfield Centre in Cheshunt?',
        a: `Nando's opening notice for Cheshunt mentions free 24 hour parking at the site. A separate parking directory lists a free two hour stay at Brookfield Centre. Those details differ, so signs in the car park give the final word. Blue Badge holders should check bay locations near the Tesco Extra entrance on arrival.`,
      },
      {
        q: 'Where exactly is the Cheshunt Retail Park restaurant?',
        a: `Nando's places the restaurant inside Tesco Extra at the Brookfield Centre in Cheshunt. The site sits just off the A10 near Waltham Cross in Hertfordshire. Use the postcode EN8 0TA to reach the right part of the centre. The street map on this page shows the surrounding roads around Brookfield.`,
      },
      {
        q: 'What time does the Cheshunt Retail Park branch open on Sunday?',
        a: `The Cheshunt Retail Park branch opens at 11am on Sunday and closes at 8pm. That Sunday closing time is two hours earlier than Monday and Tuesday evenings. Wednesday to Friday stay open latest, closing at 10:30pm for evening diners. Check the official Nando's page before visiting Brookfield on a bank holiday weekend.`,
      },
    ],
  },

  chester: {
    h1: "Nando's Chester | Address, Opening Times and Directions",
    title: "Nando's Chester | Address, Opening Times and Directions",
    keyword: "Nando's Chester",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/chester',
      'https://intravel.net/chester/restaurants-cafes/nandos',
      'https://www.cheshirewestandchester.gov.uk/asset-library/cw-chester-centre-pr-bus-stops-map1.pdf',
    ],
    intro: `Bridge Street sits right in the historic heart of Chester city centre. This Nando's Chester guide covers the address, opening hours and nearby bus stops. It also explains parking options and other branches within reach of the city walls. Sunday closes at 4pm, so plan any weekend lunches early.`,
    sections: [
      {
        h: "Where Is Nando's Chester? Address, Postcode and Map",
        p: [
          `The restaurant sits at 61 Bridge Street in Chester city centre, Cheshire. Use the postcode CH1 1NG when searching for the Bridge Street entrance.`,
          `Bridge Street is one of the main shopping streets inside the old city walls. The street map above shows the restaurant among the surrounding city streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '61 Bridge Street, Chester'],
            ['Postcode', 'CH1 1NG'],
            ['Phone', '01244 311582'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Bridge Street',
        p: [
          `Bridge Street collection orders can be placed through the Nando's app or website. Select the Chester city centre restaurant to see current collection slots.`,
          `Delivery apps may serve homes across Chester, with fees depending on your postcode. Check our [Nando's prices for Chester city diners](/) page before you choose a meal.`,
        ],
      },
      {
        h: 'Walking to Bridge Street in Chester City Centre',
        p: [
          `Bridge Street sits in the compact city centre, so many Chester visitors arrive on foot. Shops, bus stops and Park and Ride stands lie within a short stroll.`,
          `Train users can plan their trip on National Rail Enquiries before leaving home. A map app then shows the walking route from Chester station to Bridge Street.`,
        ],
      },
      {
        h: 'Bus Stops Near Bridge Street in Chester',
        p: [
          `One travel listing puts the Pepper Street Park and Ride stand about 68 metres away. Lower Bridge Street Stand Y is listed at roughly 93 metres from the restaurant.`,
          `Grosvenor Street Stop X sits around 107 metres away, per the same listing. Check the council bus maps or Traveline for current Chester routes and times.`,
        ],
      },
      {
        h: 'Driving Into Chester for a Bridge Street Meal',
        p: [
          `Bridge Street lies inside the historic core, so driving to the door is impractical. Plan to park in a city car park and walk the final stretch.`,
          `Chester Park and Ride sites suit drivers who want to avoid city centre traffic. Buses from those sites stop on Pepper Street, close to the restaurant.`,
        ],
      },
      {
        h: 'Car Parks Close to Bridge Street',
        p: [
          `We found no car park attached to the Bridge Street restaurant itself. Cheshire West and Chester Council publishes details of its city centre car parks online.`,
          `Check the council parking page for current charges, opening times and Blue Badge bays. Signs at each Chester car park show the tariff before you pay.`,
        ],
      },
      {
        h: 'Is the Bridge Street Restaurant on the Halal List',
        p: [
          `The Bridge Street restaurant does not appear on the halal list kept on this site. Nando's maintains a much longer official list covering branches across the UK.`,
          `Look at nandos.co.uk/halal to confirm the current position for the Chester restaurant. You can also call 01244 311582 to ask the Bridge Street team.`,
        ],
      },
      {
        h: 'Chester Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11am to 10pm, and Wednesday closes at 10:30pm. Thursday and Friday stay open latest at Bridge Street, until 11pm each night.`,
          `Saturday trading runs from 11am to 10pm, while Sunday closes early at 4pm. We checked these Chester city hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'How to Phone the Chester City Centre Team',
        p: [
          `Ring 01244 311582 to reach staff at the Bridge Street restaurant in Chester. The number is listed on the official Nando's page for this city centre branch.`,
          `Bridge Street staff can talk through allergens, since ingredients and suppliers sometimes change. Have your order reference ready when calling about a Chester collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chester",
        p: [
          `[Broughton Park](/locations/broughton-park/) over the Welsh border is about 3.8 miles away in a straight line. Cheshire Oaks near Ellesmere Port is about 5.3 miles north of Bridge Street.`,
          `Wrexham in Eagles Meadow Shopping Centre lies around 10.8 miles to the south. Bromborough on the Wirral is about 11.1 miles from the Chester restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which bus stop is closest to the Bridge Street restaurant?',
        a: `A travel listing names the Pepper Street Park and Ride stand as the closest stop. That stand sits roughly 68 metres from the Bridge Street restaurant entrance. Lower Bridge Street and Grosvenor Street stops are also within about 110 metres. Confirm current Chester services on Traveline or the council bus maps before travelling.`,
      },
      {
        q: 'Is there parking at the Chester Bridge Street branch?',
        a: `The Bridge Street restaurant has no car park of its own that we could find. Council car parks around Chester city centre offer paid spaces within walking distance. Park and Ride buses also stop on Pepper Street, a short walk from the door. Check the council parking page for current Chester tariffs and opening times.`,
      },
      {
        q: 'What time does the Chester branch close on Sunday?',
        a: `The Chester branch closes at 4pm on Sunday after opening at 11am. That makes Sunday a lunch day rather than an evening option at Bridge Street. Thursday and Friday stay open the latest, with doors closing at 11pm. Check the official Nando's page before bank holidays, when Chester hours can change.`,
      },
    ],
  },

  chesterfield: {
    h1: "Nando's Chesterfield | Address, Opening Times and Directions",
    title: "Nando's Chesterfield | Address, Opening Times and Directions",
    keyword: "Nando's Chesterfield",
    secondary: [],
    sources: [
      'https://nandos.ie/restaurants/chesterfield',
      'https://www.rateyournandos.com/restaurant/chesterfield/review-0',
      'https://chesterfield.gov.uk/car-parks',
    ],
    intro: `Alma Leisure Park pairs a cinema trip with a meal on the edge of Chesterfield. This Nando's Chesterfield guide covers the Derby Road address and daily opening hours. It also explains station walks, parking and nearby Sheffield branches. Every day opens at 11am, including Sunday, which closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Chesterfield? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at Alma Leisure Park on Derby Road, Chesterfield. Use the postcode S40 2EZ to find the leisure park entrance by car.`,
          `Alma Leisure Park also holds a Cineworld cinema and a Nuffield gym. The street map above shows Derby Road and the routes into the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Alma Leisure Park, Derby Road, Chesterfield'],
            ['Postcode', 'S40 2EZ'],
            ['Phone', '01246 277548'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Alma Leisure Park',
        p: [
          `Alma Leisure Park collection orders run through the official Nando's app and website. Pick the Derby Road restaurant to see the collection times available today.`,
          `Delivery apps may reach homes across Chesterfield, with fees based on your exact postcode. Look through our [Nando's calories and prices for Derbyshire](/) page first.`,
        ],
      },
      {
        h: 'Walking From Chesterfield Station to Alma Leisure Park',
        p: [
          `One visitor review puts Chesterfield railway station just under a mile from the restaurant. That walk follows town roads toward Derby Road and the leisure park.`,
          `Allow roughly twenty minutes at an easy pace, and check a map first. National Rail Enquiries lists current train times into Chesterfield station every day.`,
        ],
      },
      {
        h: 'Buses Toward Derby Road and Alma Leisure Park',
        p: [
          `We found no published bus stop details for Alma Leisure Park itself in our search. Derby Road is a main road leading south from Chesterfield town centre.`,
          `Search Traveline or Derbyshire bus timetables using the postcode S40 2EZ. Check the last bus home before booking a late cinema trip and dinner.`,
        ],
      },
      {
        h: 'Driving to Alma Leisure Park From the M1',
        p: [
          `One visitor review says Chesterfield sits about six miles from the M1 motorway. Drivers then follow town roads toward Derby Road and the leisure park.`,
          `Enter S40 2EZ in your sat nav to reach Alma Leisure Park directly. Evening film times can make the park and its roads busier on weekends.`,
        ],
      },
      {
        h: 'Parking Options at Alma Leisure Park',
        p: [
          `We could not find published parking rules for the Alma Leisure Park car park. Retail and leisure parks often set time limits, so read signs on arrival.`,
          `Chesterfield Borough Council lists its own town car parks and charges online. Check that page if you plan to park closer to the town centre.`,
        ],
      },
      {
        h: 'Halal Status at the Derby Road Restaurant',
        p: [
          `The Derby Road restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other Derbyshire restaurants.`,
          `Check nandos.co.uk/halal for the current position before visiting Alma Leisure Park. Staff on 01246 277548 can also help with any questions about your meal.`,
        ],
      },
      {
        h: 'Chesterfield Opening Times Across the Week',
        p: [
          `Monday and Tuesday run from 11am to 10pm at Alma Leisure Park. Wednesday to Friday stay open until 10:30pm for anyone leaving a later film.`,
          `Saturday and Sunday both run from 11am to 10pm at this Derby Road site. We checked these Chesterfield hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Alma Leisure Park Team',
        p: [
          `Call 01246 277548 to reach the restaurant team at Alma Leisure Park. That number is listed on the official Nando's page for the Derby Road branch.`,
          `Derby Road staff can explain allergens, since recipes and suppliers may change. Keep your order details close by when calling about a Chesterfield collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chesterfield",
        p: [
          `[Sheffield Crystal Peaks](/locations/sheffield-crystal-peaks/) is the closest alternative, about 8.4 miles away in a straight line. Sheffield Ecclesall Road is roughly 10.1 miles north of Alma Leisure Park.`,
          `Sheffield Moor sits about 10.4 miles away in the city centre shopping area. Sheffield West Street is around 10.7 miles from the Derby Road restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Alma Leisure Park from Chesterfield station?',
        a: `One visitor review puts Chesterfield station just under a mile from Alma Leisure Park. That is a reasonable walk for most people, taking around twenty minutes. Taxis wait at many stations and can shorten the trip on wet evenings. Check National Rail Enquiries for train times before planning a late meal.`,
      },
      {
        q: 'Does the Chesterfield branch open late on Sunday?',
        a: `Yes, the Chesterfield branch stays open until 10pm on Sunday, matching Saturday hours. Opening starts at 11am, which leaves a long window for weekend meals. Wednesday to Friday evenings run a little later, closing at 10:30pm each night. Check the official Nando's page before bank holidays, when Alma Leisure Park hours may change.`,
      },
      {
        q: 'What else is at Alma Leisure Park in Chesterfield?',
        a: `Alma Leisure Park holds a Cineworld cinema, a Nuffield gym and other restaurants. That mix makes the park a common choice for a film and dinner evening. Parking rules for the site were not published in the sources we checked. Read the car park signs carefully when you arrive on Derby Road.`,
      },
    ],
  },

  chichester: {
    h1: "Nando's Chichester | Address, Opening Times and Directions",
    title: "Nando's Chichester | Address, Opening Times and Directions",
    keyword: "Nando's Chichester",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/chichester',
      'https://www.nandos.co.uk/explore/blog/restaurant-refurb-chichester',
      'https://chichester.gov.uk/carparks',
      'https://bustimes.org/localities/chichester-w-sussex',
    ],
    intro: `Chichester Gate makes an easy stop after a train ride into West Sussex. This Nando's Chichester guide covers the Terminus Road address, hours and station walk. It also explains buses, parking and nearby branches along the south coast. Every day opens at 11:30am, and Sunday closes at 5pm.`,
    sections: [
      {
        h: "Where Is Nando's Chichester? Address, Postcode and Map",
        p: [
          `The restaurant sits in Chichester Gate Leisure Park on Terminus Road, West Sussex. Nando's places it near the Cineworld cinema and opposite Nuffield Health.`,
          `Use the postcode PO19 8EL to find the leisure park by car or on foot. The street map above shows Terminus Road and the railway line nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Chichester Gate Leisure Park, Terminus Road, Chichester'],
            ['Postcode', 'PO19 8EL'],
            ['Phone', '01243 539768'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Chichester Gate',
        p: [
          `Chichester Gate collection orders can be placed through the Nando's app and website. Select the Terminus Road restaurant to see the collection slots available today.`,
          `Delivery apps may reach parts of Chichester, with fees set by your postcode. See our [Nando's menu costs for West Sussex diners](/) before ordering anything.`,
        ],
      },
      {
        h: 'Walking to Chichester Gate From the Railway Station',
        p: [
          `Nando's says the restaurant is about a five minute walk from Chichester station. That short walk makes the train a simple choice for Terminus Road meals.`,
          `Check National Rail Enquiries for Chichester train times, especially on quieter Sundays. Late evening services can be less frequent, so plan your return journey too.`,
        ],
      },
      {
        h: 'Bus Services Around Chichester Station and Terminus Road',
        p: [
          `Nando's does not list any bus routes on its page for the Chichester Gate restaurant. We could not confirm which stop sits closest to the leisure park entrance.`,
          `Bus timetable sites list several local routes running through Chichester bus station. Check Traveline for current services and stops before heading to Terminus Road.`,
        ],
      },
      {
        h: 'Driving to Chichester Gate Leisure Park',
        p: [
          `Drivers can enter PO19 8EL to reach Chichester Gate on Terminus Road. The leisure park sits close to the railway line and Chichester station.`,
          `City centre traffic can build at busy times of day, especially on weekends. Allow extra time if you have a fixed collection slot at Chichester Gate.`,
        ],
      },
      {
        h: 'Parking Near the Terminus Road Restaurant',
        p: [
          `We found no confirmed parking details for the Chichester Gate restaurant itself. Chichester District Council publishes its city car parks and charges online.`,
          `Check the council page before travelling, as tariffs and opening times can change. Signs at Chichester Gate will show any rules for the leisure park parking spaces.`,
        ],
      },
      {
        h: 'Halal Status at the Chichester Gate Branch',
        p: [
          `The Chichester Gate restaurant is not included on the halal list on this site. Nando's keeps a longer official list that may cover other Sussex branches.`,
          `Visit nandos.co.uk/halal to confirm the current position before your Terminus Road visit. The team on 01243 539768 can also answer your questions directly by phone.`,
        ],
      },
      {
        h: 'Chichester Opening Times on Each Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at the Chichester Gate restaurant. Wednesday to Friday close half an hour later, at 10:30pm each evening.`,
          `Saturday trades from 11:30am to 10pm, and Sunday closes early at 5pm. These Chichester hours were checked in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'How to Contact the Chichester Gate Restaurant',
        p: [
          `Phone 01243 539768 to speak with the Chichester Gate team on Terminus Road. The number comes from the official Nando's page for this restaurant.`,
          `Raise allergen questions with Chichester Gate staff, as recipes can change over time. Have your order details ready when you ring about a West Sussex collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chichester",
        p: [
          `[Bognor Arun Retail Park](/locations/bognor-arun-retail-park/) is about 5.5 miles away in a straight line. Portsmouth Pompey Centre lies around 12.6 miles west of Chichester Gate.`,
          `Portsmouth Gunwharf Quays sits about 14.3 miles away in a straight line too. Fareham on Market Quay is roughly 17.3 miles from the Terminus Road restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Chichester Gate from Chichester railway station?',
        a: `Nando's describes the Chichester Gate restaurant as about five minutes from the station. Terminus Road runs close to the railway, so the route is short and direct. That makes the train a sensible choice for a meal on the south coast. Check National Rail Enquiries for Sunday services before planning your Chichester trip.`,
      },
      {
        q: 'What time does the Chichester branch close on Sunday?',
        a: `The Chichester branch closes at 5pm on Sunday after opening at 11:30am. Weekday evenings run later, until 10pm or 10:30pm depending on the day. Saturday follows a similar pattern, closing at 10pm for evening diners in Chichester. Check the official Nando's page before bank holidays, when Chichester Gate hours may change.`,
      },
      {
        q: 'What is near the Chichester Gate restaurant?',
        a: `Nando's places the restaurant near the Cineworld cinema at Chichester Gate Leisure Park. Nuffield Health sits just opposite, according to the official restaurant description. The railway station is about five minutes away on foot along Terminus Road. The street map on this page shows these nearby landmarks around the leisure park.`,
      },
    ],
  },

  chiswick: {
    h1: "Nando's Chiswick | Address, Opening Times and Directions",
    title: "Nando's Chiswick | Address, Opening Times and Directions",
    keyword: "Nando's Chiswick",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/chiswick',
      'https://www.accessable.co.uk/venues/nando-s-london',
      'https://www.nandos.ie/restaurants/chiswick',
      'https://www.openingtimesin.uk/nandos-chiswick',
    ],
    intro: `Chiswick High Road is busy with shops, cafes and buses most days. This Nando's Chiswick guide covers the address, opening hours and closest stations. It also explains bus stops, street parking and nearby west London branches. Saturday opens slightly later at noon, so check before an early lunch.`,
    sections: [
      {
        h: "Where Is Nando's Chiswick? Address, Postcode and Map",
        p: [
          `The restaurant occupies 187 to 189 Chiswick High Road in west London. Use the postcode W4 2DR when you search for the Chiswick High Road entrance.`,
          `The branch sits along the main shopping stretch, with stations on several sides. The street map above shows Chiswick High Road and the side streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '187 to 189 Chiswick High Road, Chiswick, London'],
            ['Postcode', 'W4 2DR'],
            ['Phone', '020 8995 7533'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Chiswick High Road',
        p: [
          `Chiswick High Road collection orders can be placed in the Nando's app or website. Choose the W4 restaurant to see which collection times are open today.`,
          `Delivery apps may reach homes around Chiswick and Turnham Green, with fees by postcode. Read our [Nando's menu guide for W4 diners](/) before you choose dishes.`,
        ],
      },
      {
        h: 'Tube and Train Stations Near Chiswick High Road',
        p: [
          `An access guide names Chiswick Park as the nearest Underground station to the restaurant. The same guide lists Gunnersbury as the nearest mainline station for rail travellers.`,
          `Nando's Ireland also describes Turnham Green station as a short walk from the branch. Compare routes on the TfL journey planner, as walking times differ by station.`,
        ],
      },
      {
        h: 'Bus Stops and Routes Along Chiswick High Road',
        p: [
          `An access guide reports a bus stop within about 150 metres of the Chiswick restaurant. A directory names nearby stops including Old Market Place and Duke Road.`,
          `That directory lists routes such as 94, 110, 237, 267 and E3 nearby. Check those route numbers with TfL before travelling, since third party lists can date.`,
        ],
      },
      {
        h: 'Driving to Chiswick High Road in West London',
        p: [
          `Chiswick High Road is a busy shopping street with heavy traffic at peak times. Drivers should allow extra time and look for parking before reaching the restaurant.`,
          `Check the TfL website for any road charges that apply to your vehicle in London. Hounslow Council pages explain local parking controls and restrictions around Chiswick.`,
        ],
      },
      {
        h: 'Parking Options Near the Chiswick High Road Branch',
        p: [
          `An access guide says the venue does not have its own car park. It lists on street Blue Badge parking off Chiswick High Road for disabled visitors.`,
          `Marked parking bays also appear nearby, but times and charges vary by street. Read every sign carefully, because west London parking enforcement can be strict.`,
        ],
      },
      {
        h: 'Halal Information for the W4 Restaurant',
        p: [
          `The W4 restaurant does not appear on the halal list kept on this site. Nando's runs a longer official list that changes as west London branches update.`,
          `Use nandos.co.uk/halal to confirm the current position for the Chiswick High Road site. Staff on 020 8995 7533 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Chiswick Opening Times From Monday to Sunday',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm on Chiswick High Road. Wednesday to Friday open at 11:30am and close a little later, at 10:30pm.`,
          `Saturday opens at noon and closes at 10pm, while Sunday runs 11:30am to 10pm. We checked these W4 hours in November 2026, so confirm bank holidays online.`,
        ],
      },
      {
        h: 'How to Call the Chiswick High Road Team',
        p: [
          `Ring 020 8995 7533 to speak with staff at the Chiswick High Road restaurant. That number is shown on the official Nando's page for this west London branch.`,
          `Ask W4 staff about allergens on each visit, since recipes and suppliers can change. Keep your order details ready if you call about a Chiswick collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chiswick",
        p: [
          `[Hammersmith](/locations/hammersmith/) on Hammersmith Broadway is about 1.4 miles away in a straight line. Shepherds Bush on Uxbridge Road is roughly 1.5 miles from Chiswick High Road.`,
          `Ealing Common, beside the station buildings on Uxbridge Road, is about 1.8 miles away. Westfield London in Shepherd's Bush sits around 1.9 miles from the W4 restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is nearest to the Chiswick High Road restaurant?',
        a: `An access guide names Chiswick Park as the nearest Underground station to the restaurant. Gunnersbury is listed as the nearest mainline station in that same guide. Nando's Ireland also mentions Turnham Green as a short walk from the branch. Use the TfL journey planner to compare walking routes from each W4 station.`,
      },
      {
        q: 'Is there a car park at the Chiswick branch?',
        a: `No, an access guide says the Chiswick branch does not have its own car park. On street Blue Badge parking is available off Chiswick High Road nearby. Other marked bays appear on local streets, with rules that vary by location. Check Hounslow Council parking information and street signs before leaving your car.`,
      },
      {
        q: 'What time does the Chiswick restaurant open on Saturday?',
        a: `The Chiswick restaurant opens at noon on Saturday, later than any other day. It then stays open until 10pm for Saturday evening diners on the High Road. Sunday opens earlier at 11:30am and also closes at 10pm in the evening. Check the official Nando's page before bank holidays, when W4 hours may change.`,
      },
    ],
  },

  'chorley-market-walk': {
    h1: "Nando's Chorley Market Walk | Address, Opening Times and Directions",
    title: "Nando's Chorley Market Walk | Address, Opening Times and Directions",
    keyword: "Nando's Chorley Market Walk",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/chorley-market-walk',
      'https://chorley.gov.uk/news/article/93/planning-applications-submitted-to-chorley-council-for-new-nando-s-restaurant',
      'https://chorley.gov.uk/chorley-markets/coach-parking',
      'https://centrallocalplan.lancashire.gov.uk/media/2407/parking_map_flyer_a5_flyer_feb2025.pdf',
    ],
    intro: `Market Walk is a new Nando's address in central Chorley, Lancashire. This Nando's Chorley Market Walk guide covers the unit address and listed opening hours. It also explains the bus station, parking and other branches nearby. Check the official page first, as the branch was recently listed as coming soon.`,
    sections: [
      {
        h: "Where Is Nando's Chorley Market Walk? Address, Postcode and Map",
        p: [
          `The restaurant uses Unit 4B in the Market Walk shopping centre in Chorley town centre. Enter the postcode PR7 1FD to find the shopping centre on your map.`,
          `Chorley Council announced plans for the Market Walk restaurant, subject to planning approval. The street map above shows Market Walk and the surrounding town centre streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 4B, Market Walk, Chorley'],
            ['Postcode', 'PR7 1FD'],
            ['Phone', '01257 444207'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Market Walk in Chorley',
        p: [
          `Once open, Market Walk collection orders should appear in the Nando's app and website. Search for Chorley in the app to check whether ordering is live yet.`,
          `Delivery apps may cover homes around Chorley, with fees set by your own postcode. Compare dishes first using our [Nando's menu price checker for Chorley](/) page.`,
        ],
      },
      {
        h: 'Walking to Market Walk From Chorley Interchange',
        p: [
          `Chorley Council says its markets sit within a five minute walk of the bus station. Market Walk lies in the same town centre area near those markets.`,
          `Rail travellers can check National Rail Enquiries for train times into Chorley station. A map app will then plot the walking route to Market Walk itself.`,
        ],
      },
      {
        h: 'Bus Services at Chorley Interchange on Clifford Street',
        p: [
          `Chorley Interchange on Clifford Street is the main bus station for the town. The council lists the interchange postcode as PR7 1AQ for anyone planning ahead.`,
          `We could not confirm which routes stop closest to Market Walk itself. Search Traveline or Lancashire bus timetables before a late Chorley evening meal.`,
        ],
      },
      {
        h: 'Driving to Chorley Town Centre and Market Walk',
        p: [
          `Drivers can enter PR7 1FD to reach the Market Walk area of Chorley town centre. The council parking flyer then points visitors toward car parks for Market Walk.`,
          `Weekend shopping trips can make central Chorley streets busier than quiet weekdays. Allow a few extra minutes when driving in for a planned collection time.`,
        ],
      },
      {
        h: 'Car Parks Serving Market Walk in Chorley',
        p: [
          `A council parking flyer marks car parks near Market Walk, including Hollinshead Street options. One of those car parks is labelled as the place to park for Market Walk.`,
          `Chorley Council also says the town centre has plenty of parking for visitors. Check the council website for current tariffs before you leave the car.`,
        ],
      },
      {
        h: 'Halal Status for the Market Walk Branch',
        p: [
          `The Market Walk restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may cover other Lancashire branches.`,
          `Check nandos.co.uk/halal to confirm the position for the Chorley restaurant once it opens. You can also ring 01257 444207 and ask the Market Walk team.`,
        ],
      },
      {
        h: 'Chorley Market Walk Listed Opening Times',
        p: [
          `Monday and Tuesday are listed from 11am to 10pm at the Market Walk unit. Wednesday to Friday open at 11:30am and run until 10:30pm each evening.`,
          `Saturday runs from 11am to 10pm, and Sunday from 11am until 4pm. We checked these Chorley hours in November 2026, so confirm the opening date online.`,
        ],
      },
      {
        h: 'Phone Number for the Market Walk Restaurant',
        p: [
          `Call 01257 444207 to reach the Market Walk restaurant team in Chorley town centre. That number appears on the official Nando's listing for this new branch.`,
          `Ask Market Walk staff about allergens directly, as recipes and suppliers can change. Keep your order reference ready when calling about a Chorley collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chorley",
        p: [
          `[Bolton Middlebrook](/locations/bolton-middlebrook/) is about 6.1 miles away in a straight line. Wigan at Robin Park sits roughly 7.7 miles south west of Market Walk.`,
          `Preston Market Place on Cheapside is about 7.8 miles north of Chorley town centre. Preston Deepdale in Deepdale Shopping Park lies around 8.4 miles from Chorley.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Chorley Market Walk restaurant open yet?',
        a: `When we checked, the official Nando's page still listed Market Walk as coming soon. Chorley Council had expected the restaurant to arrive during 2026, subject to planning. Our listed hours come from data checked on 29 November 2026 for this unit. Confirm the opening date on the Nando's website before making a special trip.`,
      },
      {
        q: 'Where should I park for Market Walk in Chorley?',
        a: `A Chorley Council parking flyer marks car parks for Market Walk, including Hollinshead Street. One of those car parks carries a label telling Market Walk visitors to park there. The council also says the town centre offers plenty of parking spaces. Check the council website for current charges before you visit.`,
      },
      {
        q: 'How far is Market Walk from Chorley bus station?',
        a: `Chorley Council says the town markets sit within five minutes of the bus station. Market Walk lies in the same central area, so the walk stays short. The bus station is Chorley Interchange on Clifford Street, postcode PR7 1AQ. Check Traveline for routes and times before you set off for Market Walk.`,
      },
    ],
  },

  'clapham-high-street': {
    h1: "Nando's Clapham High Street | Address, Opening Times and Directions",
    title: "Nando's Clapham High Street | Address, Opening Times and Directions",
    keyword: "Nando's Clapham High Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/clapham-high-street',
      'https://www.openingtimesin.uk/nandos-clapham-high-street',
      'https://tfl.gov.uk/bus/stop/490000051D/clapham-north-station',
    ],
    intro: `Three stations sit within easy reach of this south London high street. This Nando's Clapham High Street guide covers the address, hours and nearest bus stop. It also explains tube links, parking and nearby branches in Brixton and Balham. Sunday closes at 7pm, so plan later dinners for other days.`,
    sections: [
      {
        h: "Where Is Nando's Clapham High Street? Address, Postcode and Map",
        p: [
          `The restaurant sits at 59 to 63 Clapham High Street in south west London. Use the postcode SW4 7TG when searching for the high street entrance.`,
          `Clapham High Street runs between Clapham Common and Clapham North in Lambeth. The street map above shows the restaurant and the stations along the road.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '59 to 63 Clapham High Street, Clapham, London'],
            ['Postcode', 'SW4 7TG'],
            ['Phone', '020 7622 1475'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Clapham High Street',
        p: [
          `SW4 collection orders can be placed through the Nando's app or the official website. Select the Clapham High Street restaurant to see today's collection slots.`,
          `Delivery apps may reach homes across Clapham and Stockwell, with fees set by postcode. Plan ahead with our [Nando's food and price list for SW4](/) page.`,
        ],
      },
      {
        h: 'Tube and Rail Stations Close to Clapham High Street',
        p: [
          `Nando's says the restaurant is a short walk from Clapham North and Clapham Common. Clapham High Street Overground station is also close to the SW4 restaurant.`,
          `One directory puts Clapham North about 1,040 feet away from the branch door. Check the TfL journey planner for current tube and Overground service times.`,
        ],
      },
      {
        h: 'Bus Routes Stopping at St Luke\'s Avenue',
        p: [
          `Nando's names St Luke's Avenue, Stop H, as the closest bus stop to the restaurant. Routes 50, 88, 155, 322 and 345 serve that stop, with the N155 overnight.`,
          `Other stops along Clapham High Street carry extra routes toward Brixton and Battersea. Use TfL live arrivals for St Luke's Avenue on the day you travel.`,
        ],
      },
      {
        h: 'Driving to Clapham High Street in South London',
        p: [
          `Clapham High Street is a busy town centre road with buses, cyclists and heavy traffic. Driving here can be slow, so public transport often suits SW4 visits better.`,
          `Check the TfL website for any London road charges linked to your vehicle. Lambeth Council explains parking controls on streets around Clapham High Street.`,
        ],
      },
      {
        h: 'Parking Around the SW4 Restaurant',
        p: [
          `We found no car park belonging to the Clapham High Street restaurant itself. Nearby streets fall under Lambeth Council parking rules, with marked bays and time limits.`,
          `Read every sign before parking, as controlled zones can apply on weekends. Lambeth Council lists Blue Badge parking information for visitors on its website.`,
        ],
      },
      {
        h: 'Is the Clapham High Street Branch on the Halal List',
        p: [
          `This SW4 restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other south London branches.`,
          `See nandos.co.uk/halal for the current position at the Clapham High Street site. The restaurant team on 020 7622 1475 can also help with questions.`,
        ],
      },
      {
        h: 'Clapham High Street Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at this Clapham restaurant. Wednesday to Friday keep the same start and close later, at 10:30pm.`,
          `Saturday opens at noon until 10pm, and Sunday runs from 11:30am until 7pm. We checked these SW4 hours in November 2026, so confirm bank holidays online.`,
        ],
      },
      {
        h: 'Contacting the Clapham High Street Restaurant',
        p: [
          `Phone 020 7622 1475 to reach the team at 59 to 63 Clapham High Street. The official Nando's page for this SW4 branch lists the same phone number.`,
          `Ask Clapham staff about allergens each time, since ingredients can change between visits. Keep your order details nearby when calling about an SW4 collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Clapham",
        p: [
          `[Brixton](/locations/brixton/) on Stockwell Road is about 0.8 miles away in a straight line. Battersea Power Station sits around 1.4 miles away inside the Turbine Hall building.`,
          `Balham on Balham High Road is also roughly 1.4 miles from Clapham High Street. Clapham Northcote Road near Clapham Junction lies about 1.5 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which bus stop is closest to the Clapham High Street restaurant?',
        a: `Nando's names St Luke's Avenue, Stop H, as the nearest bus stop to this branch. Routes 50, 88, 155, 322 and 345 call there during the day. The N155 night bus also serves the stop for late journeys home across south London. Check TfL live arrivals before leaving, as routes and times can change.`,
      },
      {
        q: 'Which tube station is nearest to the Clapham High Street branch?',
        a: `Nando's says Clapham North and Clapham Common stations are both a short walk away. One directory puts Clapham North about 1,040 feet from the SW4 restaurant door. Clapham High Street Overground station is also close by on the same road. Use the TfL journey planner to pick the most convenient Clapham station.`,
      },
      {
        q: 'What time does the Clapham High Street branch close on Sunday?',
        a: `The Clapham High Street branch closes at 7pm on Sunday after an 11:30am start. Weekday evenings stay open later, until 10pm or 10:30pm depending on the day. Saturday opens at noon and closes at 10pm for evening diners in SW4. Check the official Nando's page before bank holidays, when hours may differ.`,
      },
    ],
  },

  'clapham-northcote-road': {
    h1: "Nando's Clapham Northcote Road | Address, Opening Times and Directions",
    title: "Nando's Clapham Northcote Road | Address, Opening Times and Directions",
    keyword: "Nando's Clapham Northcote Road",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/clapham-northcote-road',
      'https://nandos.co.uk/explore/blog/restaurant-refurb-clapham-northcote-road',
      'https://bustimes.org/stops/490005333X',
    ],
    intro: `Northcote Road is a lively street of shops and cafes near Clapham Junction. This Nando's Clapham Northcote Road guide covers the address and weekly opening hours. It also explains the station walk, bus stops and parking near SW11. Sunday closes at 7pm, so plan weekend evenings with that in mind.`,
    sections: [
      {
        h: "Where Is Nando's Clapham Northcote Road? Address, Postcode and Map",
        p: [
          `The restaurant sits at 1a Northcote Road in Battersea, south west London. Use the postcode SW11 1NG to find the northern end of Northcote Road.`,
          `The branch lies a short walk from Clapham Junction station and its many rail links. The street map above shows Northcote Road and the streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '1a Northcote Road, London'],
            ['Postcode', 'SW11 1NG'],
            ['Phone', '020 7228 6221'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Northcote Road',
        p: [
          `Northcote Road collection orders run through the Nando's app and official website. Choose the SW11 restaurant to see which collection times remain open today.`,
          `Delivery apps may cover homes around Battersea and Clapham Junction, with fees by postcode. Browse our [Nando's menu and kcal guide for SW11](/) before ordering food.`,
        ],
      },
      {
        h: 'Walking From Clapham Junction to Northcote Road',
        p: [
          `Nando's puts the restaurant about a six minute walk from Clapham Junction station. An older Nando's blog post gave a longer estimate of around ten minutes instead.`,
          `Clapham Junction links many National Rail and Overground routes across London. Check National Rail Enquiries for current train times before you set off.`,
        ],
      },
      {
        h: 'Bus Routes 35 and 37 to Northcote Road',
        p: [
          `Nando's says routes 35 and 37 stop at Northcote Road, Stop X or Stop Z. A timetable site also lists routes 49, 77, 219 and 337 at Stop X.`,
          `Those route lists come from different sources, so check TfL before relying on them. TfL live arrivals show current times for each Northcote Road stop.`,
        ],
      },
      {
        h: 'Driving to Northcote Road in Battersea',
        p: [
          `Northcote Road sits near the Clapham Junction area, where traffic and buses share narrow roads. Public transport usually makes an easier choice for a meal in SW11.`,
          `Check the TfL website for any London road charges that apply to your car. Wandsworth Council explains parking controls on streets around Northcote Road.`,
        ],
      },
      {
        h: 'Parking Near the SW11 Restaurant',
        p: [
          `We found no car park belonging to the Northcote Road restaurant itself. Surrounding streets follow Wandsworth Council parking rules, with marked bays and time limits.`,
          `Read every sign before leaving your car, as controlled hours vary by street. Wandsworth Council lists Blue Badge parking details for visitors on its website.`,
        ],
      },
      {
        h: 'Halal Information for the Northcote Road Branch',
        p: [
          `The Northcote Road restaurant does not appear on the halal list on this site. Nando's keeps a longer official list that may cover other Battersea area branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for this SW11 restaurant. The team on 020 7228 6221 can also answer any questions you have.`,
        ],
      },
      {
        h: 'Northcote Road Opening Times Through the Week',
        p: [
          `Monday and Tuesday open from 11:30am to 10pm at the Northcote Road branch. Wednesday to Friday start at the same time and close later, at 10:30pm.`,
          `Saturday runs from 11:30am to 10pm, and Sunday closes earlier at 7pm. These SW11 hours were checked in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'How to Contact the Northcote Road Team',
        p: [
          `Call 020 7228 6221 to speak with staff at 1a Northcote Road in Battersea. That number is listed on the official Nando's page for the SW11 restaurant.`,
          `Northcote Road staff can explain allergens, as recipes and suppliers sometimes change. Have your order reference ready if you call about an SW11 collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Northcote Road",
        p: [
          `[Balham](/locations/balham/) on Balham High Road is about 1.2 miles away in a straight line. Wandsworth in Southside Shopping Centre sits roughly 1.3 miles from Northcote Road.`,
          `Clapham High Street is about 1.5 miles east of the SW11 restaurant. Battersea Power Station in the Turbine Hall lies around 1.8 miles away to the north.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Northcote Road from Clapham Junction station?',
        a: `Nando's describes the walk from Clapham Junction as about six minutes on foot. An older Nando's blog post suggested about ten minutes, so allow some extra time. Clapham Junction serves many National Rail and Overground routes across south London. Check National Rail Enquiries for train times before heading to Northcote Road.`,
      },
      {
        q: 'Which buses stop near the Northcote Road restaurant?',
        a: `Nando's says routes 35 and 37 stop at Northcote Road, Stop X or Stop Z. A timetable site lists routes 49, 77, 219 and 337 at Stop X too. Third party bus lists can date quickly, so confirm details before you travel. TfL live arrivals give current times for every Northcote Road stop.`,
      },
      {
        q: 'What time does the Northcote Road branch close on Sunday?',
        a: `The Northcote Road branch closes at 7pm on Sunday after opening at 11:30am. Monday to Friday evenings in SW11 run until 10pm or 10:30pm instead. Saturday also closes at 10pm, giving more time for a weekend dinner in SW11. Check the official Nando's page before bank holidays, when hours may change.`,
      },
    ],
  },

  'clink-street': {
    h1: "Nando's Clink Street | Address, Opening Times and Directions",
    title: "Nando's Clink Street | Address, Opening Times and Directions",
    keyword: "Nando's Clink Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/clink-street',
      'https://www.openingtimesin.uk/nandos-london-clink-street',
      'https://www.rateyournandos.com/restaurant/southbank-clink-street/review-7',
    ],
    intro: `Clink Street sits on the Bankside riverside, a short walk from London Bridge. This Nando's Clink Street guide covers the address, opening hours and station walk. It also explains river boats, buses and nearby City branches across the Thames. Thursday and Friday stay open until 11pm for later dinners.`,
    sections: [
      {
        h: "Where Is Nando's Clink Street? Address, Postcode and Map",
        p: [
          `The restaurant sits at 225 to 227 Clink Street in Southwark, south east London. Use the postcode SE1 9DG when searching for this riverside street.`,
          `Clink Street runs close to the south bank of the Thames near Bankside. The street map above shows the restaurant and the nearby river paths.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '225 to 227 Clink Street, London'],
            ['Postcode', 'SE1 9DG'],
            ['Phone', '020 7357 8662'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Clink Street',
        p: [
          `Clink Street collection orders can be placed through the Nando's app or official website. Pick the SE1 riverside restaurant to see the collection times open today.`,
          `Delivery apps may cover homes and offices around Southwark, with fees by postcode. Check our [Nando's dish prices for Bankside visitors](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking to Clink Street From London Bridge Station',
        p: [
          `Nando's says the restaurant is about a five minute walk from London Bridge. A visitor review also describes a short five minute walk from London Bridge station.`,
          `Directories also mention Cannon Street and Mansion House stations across the river. Check TfL or National Rail Enquiries for current services before you set off.`,
        ],
      },
      {
        h: 'Buses and River Boats Near Bankside',
        p: [
          `One listing says Thames Clipper boats stop at Bankside Pier close to the restaurant. River services can make a scenic option for visitors coming from other piers.`,
          `We could not confirm the nearest bus stop for Clink Street itself. Use the TfL journey planner to find current bus routes around London Bridge and Southwark.`,
        ],
      },
      {
        h: 'Driving Toward Clink Street in Central London',
        p: [
          `Clink Street is a small riverside street in a busy part of central London. Driving here is slow, so most diners arrive by train, tube or on foot.`,
          `Check the TfL website for road charges that may apply to central London trips. Southwark Council explains parking controls on the streets around Bankside and Clink Street.`,
        ],
      },
      {
        h: 'Parking Options Around Bankside and Clink Street',
        p: [
          `We found no car park belonging to the Clink Street restaurant itself. Street parking near Bankside is limited and controlled by Southwark Council rules.`,
          `Booking a space in advance through a parking app may suit some drivers. Always read signs carefully, as restrictions in SE1 can apply late into the evening.`,
        ],
      },
      {
        h: 'Halal Status at the Clink Street Restaurant',
        p: [
          `The Clink Street restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may include other central London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for this SE1 restaurant. Staff on 020 7357 8662 can also answer questions before your Bankside visit.`,
        ],
      },
      {
        h: 'Clink Street Opening Times on Each Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm, and Wednesday closes at 10:30pm. Thursday and Friday stay open later at this riverside branch, until 11pm.`,
          `Saturday opening starts at noon with a 10pm close, and Sunday runs 11:30am to 10pm. We checked these Bankside hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Clink Street Team',
        p: [
          `Ring 020 7357 8662 to speak with staff at 225 to 227 Clink Street. The same number appears on the official Nando's page for this Southwark branch.`,
          `Ask Bankside staff about allergens directly, since recipes and suppliers can change. Keep your order reference handy when calling about an SE1 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Clink Street",
        p: [
          `[One New Change](/locations/one-new-change/) on Cheapside is about 0.5 miles away in a straight line. Lime Street London and Southwark Arches London are also about 0.5 miles away.`,
          `Southwark Arches sits on Blackfriars Road, while Lime Street lies in the City. Liverpool Street Station is about 0.9 miles north of the Clink Street restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Clink Street from London Bridge station?',
        a: `Nando's says the Clink Street restaurant is about five minutes on foot from London Bridge. A visitor review describes the same short walk from London Bridge station. One directory gives the distance as roughly 1,930 feet in a straight line. Check TfL or National Rail Enquiries for current services before you travel.`,
      },
      {
        q: 'Can I reach the Clink Street restaurant by river boat?',
        a: `One listing says Thames Clipper boats stop at Bankside Pier close to the restaurant. River boats can suit visitors travelling from other piers along the Thames. Services and timetables change through the year, so check the operator before travelling. The street map on this page shows the riverside paths around Clink Street.`,
      },
      {
        q: 'Which nights does the Clink Street branch stay open latest?',
        a: `The Clink Street branch stays open until 11pm on Thursday and Friday nights. Wednesday closes at 10:30pm, while other days close at 10pm in the evening. Saturday opens later than usual at noon, and Sunday opens at 11:30am. Check the official Nando's page before bank holidays, when Bankside hours may differ.`,
      },
    ],
  },

  clydebank: {
    h1: "Nando's Clydebank | Address, Opening Times and Directions",
    title: "Nando's Clydebank | Address, Opening Times and Directions",
    keyword: "Nando's Clydebank",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/clydebank',
      'https://search.savills.com/property-detail/gb1132l154810',
      'https://www.accessable.co.uk/primark/access-guides/primark-clydebank',
      'https://bustimes.org/stops/608049',
    ],
    intro: `Clyde Shopping Centre draws shoppers from across West Dunbartonshire and north Glasgow. This Nando's Clydebank guide covers the Britannia Way address and weekly opening hours. It also explains buses, parking and nearby branches around Braehead and Glasgow. Every day opens at 11:30am, and Sunday stays open until 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Clydebank? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 18A of Clyde Shopping Centre at 18 Britannia Way, Clydebank. Use the postcode G81 2RZ when planning a route to the shopping centre.`,
          `Clydebank lies west of Glasgow on the north side of the River Clyde. The street map above shows Britannia Way and the roads around the centre.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 18A, Clyde Shopping Centre, 18 Britannia Way, Clydebank'],
            ['Postcode', 'G81 2RZ'],
            ['Phone', '0141 951 2015'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Clyde Shopping Centre',
        p: [
          `Clyde Shopping Centre collection orders can be placed through the Nando's app or website. Pick the Britannia Way restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes around Clydebank and Dalmuir, with fees set by postcode. Plan your order with our [Nando's price and calorie list for Clydebank](/) page.`,
        ],
      },
      {
        h: 'Getting to Clyde Shopping Centre by Train and on Foot',
        p: [
          `We could not confirm a walking time from a railway station to the Clydebank restaurant. The shopping centre sits in the town centre, so walking routes are short.`,
          `Check ScotRail or National Rail Enquiries for trains into Clydebank before you travel. A map app can then show the best walking route to Britannia Way.`,
        ],
      },
      {
        h: 'Bus Stops on Kilbowie Road Near the Centre',
        p: [
          `A bus timetable site lists a stop on Kilbowie Road, opposite Clyde Shopping Centre. Services listed at that Kilbowie Road stop include routes 60, 81 and 81B.`,
          `Access guides name Chalmers Street and the shopping centre as nearby bus points. Check Traveline Scotland for current Clydebank routes and evening times.`,
        ],
      },
      {
        h: 'Driving to Britannia Way in Clydebank',
        p: [
          `Drivers can enter G81 2RZ to reach Clyde Shopping Centre on Britannia Way. Signs around the town centre point toward the shopping centre car parks.`,
          `Weekend afternoons are often the busiest time for shoppers arriving by car. Allow a little extra time when collecting an order from the Clydebank restaurant.`,
        ],
      },
      {
        h: 'Parking at Clyde Shopping Centre',
        p: [
          `A property agent listing says Clyde Shopping Centre has about 2,500 free parking spaces. That figure comes from marketing material, so check current rules on arrival.`,
          `An access guide also notes designated Blue Badge bays within the centre car park. Read signs carefully, as time limits can apply at busy shopping periods.`,
        ],
      },
      {
        h: 'Halal Status at the Britannia Way Restaurant',
        p: [
          `The Britannia Way restaurant does not appear on the halal list on this site. Nando's keeps a longer official list that may include other Scottish branches nearby.`,
          `Check nandos.co.uk/halal to confirm the current position for the Clydebank restaurant. Staff on 0141 951 2015 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Clydebank Opening Times on Every Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm inside Clyde Shopping Centre. Wednesday to Friday keep the same start and close at 10:30pm instead.`,
          `Saturday and Sunday both open at 11:30am and close at 10pm in Clydebank. We checked these West Dunbartonshire hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Clyde Shopping Centre Team',
        p: [
          `Call 0141 951 2015 to reach the restaurant team inside Clyde Shopping Centre. The same number is listed on the official Nando's page for the Clydebank branch.`,
          `Britannia Way staff can explain allergens, since recipes and suppliers can change. Keep your order details ready when calling about a Clydebank collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Clydebank",
        p: [
          `[Glasgow the Grid](/locations/glasgow-the-grid/) at Xscape Braehead is about 2.1 miles away in a straight line. Glasgow Braehead Shopping Centre sits roughly 2.4 miles south of Clydebank.`,
          `Glasgow West End on Vinicombe Street is about 4.7 miles east of Britannia Way. Paisley at Phoenix Retail Park in Linwood lies around 4.9 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Clyde Shopping Centre in Clydebank?',
        a: `A property agent listing describes about 2,500 free parking spaces at Clyde Shopping Centre. An access guide also mentions designated Blue Badge bays in the centre car park. Marketing figures can change, so read the signs when you arrive on Britannia Way. Check the shopping centre website for any updated Clydebank parking rules.`,
      },
      {
        q: 'Which buses stop near the Clydebank restaurant?',
        a: `A timetable site lists a Kilbowie Road stop opposite Clyde Shopping Centre in Clydebank. Routes 60, 81 and 81B are listed as serving that particular stop. Access guides also mention Chalmers Street as another nearby bus point for shoppers. Check Traveline Scotland for current routes and times before you travel.`,
      },
      {
        q: 'What time does the Clydebank branch close on Sunday?',
        a: `The Clydebank branch stays open until 10pm on Sunday, matching Saturday evening hours. Sunday opening starts at 11:30am, the same time as every other day. Wednesday to Friday close a little later, at 10:30pm, for midweek dinners. Check the official Nando's page before Scottish bank holidays, when hours may change.`,
      },
    ],
  },

  'cobham-services': {
    h1: "Nando's Cobham Services | Address, Opening Times and Directions",
    title: "Nando's Cobham Services | Address, Opening Times and Directions",
    keyword: "Nando's Cobham Services",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/cobham-services',
      'https://www.accessable.co.uk/extra/m25-cobham-services-extra/access-guides/nando-s-m25-cobham-services-extra',
      'https://motorwayservices.uk/Cobham',
    ],
    intro: `A long drive round the M25 is easier with a proper meal stop. This Nando's Cobham Services guide covers the unit address, opening hours and parking. It also explains access between junctions 9 and 10 and nearby Surrey branches. Sunday closes at 5pm, so plan late weekend journeys around that.`,
    sections: [
      {
        h: "Where Is Nando's Cobham Services? Address, Postcode and Map",
        p: [
          `The restaurant occupies Unit 11 at Cobham Services, between M25 junctions 9 and 10. The postcode KT11 3DB covers the services site near Cobham in Surrey.`,
          `The services sit beside the motorway, so most visitors arrive straight from the M25. The street map above shows the site and the roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 11, M25 Junction 9/10, Cobham'],
            ['Postcode', 'KT11 3DB'],
            ['Phone', '01932 868040'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Cobham Services',
        p: [
          `Motorway travellers may find collection through the Nando's app the quickest option at Cobham. Choose the M25 services restaurant in the app to check today's collection slots.`,
          `Delivery from a motorway service area may be limited, so check your app first. Compare dishes beforehand with our [Nando's menu prices for M25 drivers](/) page.`,
        ],
      },
      {
        h: 'Reaching Cobham Services Without a Car',
        p: [
          `Cobham Services is built for motorway traffic, so walking or train access is not practical. We found no confirmed public footpath or station route to the restaurant.`,
          `Visitors without a car should consider the Leatherhead or Walton branches instead. Both sit in town centres with easier access by train and bus.`,
        ],
      },
      {
        h: 'Bus Access to the M25 Services at Cobham',
        p: [
          `We could not confirm any public bus route that serves Cobham Services directly. Local buses around Cobham and Leatherhead use nearby town roads instead.`,
          `Check Traveline for Surrey bus routes if you are planning a car free journey. For most people, the M25 services remain a stop reached only by driving.`,
        ],
      },
      {
        h: 'Driving to Cobham Services on the M25',
        p: [
          `Cobham Services sits between junctions 9 and 10 of the M25 in Surrey. Follow the services signs on the motorway to reach the main car park.`,
          `One guide warns that approach roads around the site carry double red lines. Do not stop on those roads, and use the services car park instead.`,
        ],
      },
      {
        h: 'Parking at the Cobham Motorway Services',
        p: [
          `The restaurant shares the main services car park rather than having its own spaces. One motorway guide puts the car park at about 980 spaces in total.`,
          `An access guide lists 16 Blue Badge bays, parent and child bays and EV chargers. Check signs on arrival for any parking time limits at Cobham Services.`,
        ],
      },
      {
        h: 'Halal Status at the Cobham Services Branch',
        p: [
          `The Cobham Services restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other Surrey restaurants.`,
          `Use nandos.co.uk/halal to confirm the current position before stopping at the M25 services. Staff on 01932 868040 can also answer questions about your meal.`,
        ],
      },
      {
        h: 'Cobham Services Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at the M25 services restaurant. Wednesday to Friday stay open half an hour longer, until 10:30pm.`,
          `Saturday at the services runs from 11:30am to 10pm, and Sunday closes early at 5pm. These Cobham hours were checked in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Cobham Services Team',
        p: [
          `Ring 01932 868040 to reach the team at Unit 11, Cobham Services. That number is listed on the official Nando's page for the M25 services restaurant.`,
          `Ask motorway services staff about allergens directly, as recipes and suppliers can change. Keep your order reference ready if calling about a Cobham collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Cobham",
        p: [
          `[Leatherhead](/locations/leatherhead/) on Church Street is about 3.4 miles away in a straight line. Walton Thames at The Heart sits roughly 5.6 miles from Cobham Services.`,
          `Addlestone One on Station Road is about 5.9 miles away to the north west. Epsom in Oaks Square lies around 6.3 miles east of the M25 services.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where do I park for the Cobham Services restaurant?',
        a: `The restaurant uses the shared main car park at Cobham Services on the M25. One motorway guide puts the total at about 980 car parking spaces. An access guide lists 16 Blue Badge bays and several EV charging points too. Check signs on arrival for any time limits that apply to motorway visitors.`,
      },
      {
        q: 'Which M25 junctions are closest to Cobham Services?',
        a: `Cobham Services sits between junctions 9 and 10 of the M25 in Surrey. Drivers follow the services signs from the motorway to reach the car park. One guide warns against stopping on approach roads marked with double red lines. The street map on this page shows the services site and nearby roads.`,
      },
      {
        q: 'What time does the Cobham Services branch close on Sunday?',
        a: `The Cobham Services branch closes at 5pm on Sunday after opening at 11:30am. Weekday evenings run later, with Wednesday to Friday open until 10:30pm. Saturday closes at 10pm, giving evening drivers more choice at the weekend. Check the official Nando's page before bank holidays, when motorway restaurant hours may change.`,
      },
    ],
  },

  colchester: {
    h1: "Nando's Colchester | Address, Opening Times and Directions",
    title: "Nando's Colchester | Address, Opening Times and Directions",
    keyword: "Nando's Colchester",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/colchester',
      'https://bustimes.org/stops/1500ADD0006',
      'https://www.colchester.gov.uk/markets/parking',
      'https://essexhighways.org/scheme-colchester-park-and-ride',
    ],
    intro: `Head Street sits at the heart of Colchester, with buses stopping right outside. This Nando's Colchester guide covers the address, opening hours and bus links. It also explains parking, Park and Ride and the nearby Tollgate branch. Doors open at 11:30am daily, and Sunday trading runs until 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Colchester? Address, Postcode and Map",
        p: [
          `The restaurant sits at 11 to 13 Head Street in Colchester city centre, Essex. Use the postcode CO1 1NX to find Head Street on your map app.`,
          `Head Street is a busy bus corridor close to the High Street shops. The street map above shows the restaurant and the surrounding city centre streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '11 to 13 Head Street, Colchester'],
            ['Postcode', 'CO1 1NX'],
            ['Phone', '01206 760344'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Head Street',
        p: [
          `Head Street collection orders can be placed through the Nando's app or official website. Choose the Colchester city centre restaurant to see today's collection times.`,
          `Delivery apps may cover homes across Colchester, with fees based on your postcode. Look over our [Nando's dishes and prices for Essex diners](/) before ordering.`,
        ],
      },
      {
        h: 'Walking and Train Links to Head Street',
        p: [
          `Head Street lies in the compact city centre, so many shoppers simply walk there. The High Street and other central Colchester shopping streets sit close by.`,
          `Check National Rail Enquiries for trains into Colchester before you travel. Park and Ride buses also link Colchester Station with stops on Head Street.`,
        ],
      },
      {
        h: 'Bus Stops on Head Street in Colchester',
        p: [
          `Nando's says many bus routes stop on Head Street, about a minute from the door. A timetable site lists Head Street Stop Eb, served by route 1.`,
          `Head Street has seen overnight road closures, when buses cannot use its stops. Check First Bus notices and Traveline before an evening trip into Colchester.`,
        ],
      },
      {
        h: 'Driving Into Colchester City Centre',
        p: [
          `Drivers heading to Head Street will find several council car parks around the city centre. Colchester Park and Ride offers another option for visitors coming from outside.`,
          `The Park and Ride site has about 1,000 parking spaces and bus priority measures. Its buses serve Head Street, the High Street and Colchester Station.`,
        ],
      },
      {
        h: 'Parking Near the Head Street Restaurant',
        p: [
          `Colchester City Council says several car parks serve the city centre near Head Street. Disabled parking is also provided on the High Street and on Head Street itself.`,
          `Check the council parking page for current charges before you leave home. Signs at each Colchester car park show tariffs and any time limits.`,
        ],
      },
      {
        h: 'Halal Status at the Head Street Branch',
        p: [
          `The Head Street restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may cover other Essex branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Colchester city centre site. The team on 01206 760344 can also answer your questions.`,
        ],
      },
      {
        h: 'Colchester Opening Times Across the Week',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at the Head Street restaurant. Wednesday to Friday open at the same time and close at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm in Colchester. We checked these Head Street hours in November 2026, so confirm bank holidays online.`,
        ],
      },
      {
        h: 'How to Contact the Head Street Team',
        p: [
          `Phone 01206 760344 to speak with staff at 11 to 13 Head Street. The official Nando's page for the Colchester city centre branch lists this number.`,
          `Ask Head Street staff about allergens each visit, as recipes and suppliers change. Have your order details ready when calling about a Colchester collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Colchester",
        p: [
          `[Colchester Tollgate](/locations/colchester-tollgate/) at Stane Leisure Park is about 3.0 miles away in a straight line. Braintree Village sits roughly 13.9 miles west of Head Street.`,
          `Ipswich Cardinal Park on Grafton Way is about 15.7 miles to the north. Ipswich Euro Retail Park lies around 16.5 miles from the Colchester city centre restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Do buses stop near the Head Street restaurant in Colchester?',
        a: `Yes, Nando's says many bus routes stop on Head Street, about a minute away. A timetable site lists Head Street Stop Eb as served by route 1. Park and Ride buses also include Head Street among their city centre stops. Check Traveline for current times, as overnight road closures sometimes affect Head Street.`,
      },
      {
        q: 'Where can I park for the Colchester Head Street branch?',
        a: `Colchester City Council lists several car parks serving the city centre near Head Street. Disabled parking is available on the High Street and on Head Street itself. Park and Ride offers about 1,000 spaces, with buses running into the centre. Check council pages for current tariffs before driving into Colchester.`,
      },
      {
        q: 'Is the Colchester city centre branch open late on Sunday?',
        a: `Yes, the Head Street restaurant stays open until 10pm on Sunday evenings. Sunday opening begins at 11:30am, matching every other day of the week. Wednesday to Friday close half an hour later, at 10:30pm, for midweek diners. Check the official Nando's page before bank holidays, when Colchester city centre hours may change.`,
      },
    ],
  },

  'colchester-tollgate': {
    h1: "Nando's Colchester Tollgate | Address, Opening Times and Directions",
    title: "Nando's Colchester Tollgate | Address, Opening Times and Directions",
    keyword: "Nando's Colchester Tollgate",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/colchester-tollgate',
      'https://www.openingtimesin.uk/nandos-stane-park-colchester',
      'https://essexhighways.org/scheme-colchester-park-and-ride',
    ],
    intro: `Stane Leisure Park on London Road serves the Stanway side of Colchester. This Nando's Colchester Tollgate guide covers the unit address and weekly opening hours. It also explains parking, buses and the city centre branch on Head Street. Saturday opens at noon, and Sunday closes early at 5pm.`,
    sections: [
      {
        h: "Where Is Nando's Colchester Tollgate? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at Stane Leisure Park on London Road, Colchester. Enter the postcode CO3 8PB to reach the leisure park entrance on London Road.`,
          `Directories also list the site under Stanway and Stane Park, west of Colchester. The street map above shows London Road and the retail parks around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Stane Leisure Park, London Road, Colchester'],
            ['Postcode', 'CO3 8PB'],
            ['Phone', '01206 549585'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Stane Leisure Park',
        p: [
          `Stane Leisure Park collection orders run through the Nando's app and official website. Select the Tollgate restaurant to see which collection times are free today.`,
          `Delivery apps may cover Stanway and west Colchester, with fees set by postcode. Check our [Nando's full menu for Stanway diners](/) page before choosing a meal.`,
        ],
      },
      {
        h: 'Walking or Taking the Train to Stane Leisure Park',
        p: [
          `We could not confirm a walking time from any railway station to Stane Leisure Park. The site lies on London Road, away from Colchester city centre.`,
          `Rail visitors can check National Rail Enquiries, then plan a bus or taxi onward. A map app will show walking routes from the nearest Stanway bus stop.`,
        ],
      },
      {
        h: 'Bus Services Toward London Road and Tollgate',
        p: [
          `We found no official bus details on the Nando's page for the Tollgate restaurant. Colchester Park and Ride buses do not appear to serve the Tollgate area.`,
          `Search Traveline or the Essex journey planner using the postcode CO3 8PB. Check evening times before a late meal, as frequencies may drop after dinner.`,
        ],
      },
      {
        h: 'Driving to Stane Leisure Park on London Road',
        p: [
          `Drivers can enter CO3 8PB to reach Stane Leisure Park on London Road. The site sits among several retail parks on the western edge of Colchester.`,
          `Weekend shopping traffic can slow roads around Tollgate and Stanway at peak times. Allow extra minutes if you have booked a collection slot at the restaurant.`,
        ],
      },
      {
        h: 'Parking Around the Tollgate Restaurant',
        p: [
          `We could not find published parking rules for the Stane Leisure Park car park. Leisure parks often share parking between restaurants, gyms and other units.`,
          `Read the signs on arrival for any time limits or charges at the site. Blue Badge holders should check bay locations close to the restaurant entrance.`,
        ],
      },
      {
        h: 'Halal Status for the Tollgate Branch',
        p: [
          `The Tollgate restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Essex restaurants too.`,
          `Check nandos.co.uk/halal to confirm the current position at Stane Leisure Park. Staff on 01206 549585 can also answer any questions before you travel.`,
        ],
      },
      {
        h: 'Colchester Tollgate Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm, with Wednesday and Thursday until 10:30pm. Friday opens earlier at 11am and also closes at 10:30pm.`,
          `Saturday opens at noon until 10pm, and Sunday runs from 11:30am to 5pm. We checked these Stane Leisure Park hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Stane Leisure Park Team',
        p: [
          `Call 01206 549585 to reach staff at Unit 2, Stane Leisure Park on London Road. That number appears on the official Nando's page for the Colchester Tollgate restaurant.`,
          `Tollgate staff can explain allergens, since recipes and suppliers sometimes change. Keep your order reference ready when ringing about a Stanway collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Tollgate",
        p: [
          `[Colchester](/locations/colchester/) on Head Street is about 3.0 miles away in a straight line. Braintree Village on Charter Way sits roughly 10.9 miles west of Tollgate.`,
          `Ipswich Cardinal Park is about 18.0 miles north of Stane Leisure Park. Chelmsford at Grays Brewery Yard lies around 18.4 miles away to the south west.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'What time does the Tollgate branch open on Saturday?',
        a: `The Tollgate branch opens at noon on Saturday, later than every other day. Saturday then runs until 10pm for weekend evening diners at Stane Leisure Park. Friday is the earliest start, with doors opening at 11am that morning. Check the official Nando's page before bank holidays, when Tollgate hours may differ.`,
      },
      {
        q: 'Is there parking at Stane Leisure Park?',
        a: `Stane Leisure Park has car parking, but we found no published rules or charges. Spaces are usually shared between the restaurants and other leisure units on site. Read the signs carefully on arrival for any time limits that apply. Blue Badge holders should look for marked bays near the restaurant entrance.`,
      },
      {
        q: 'How far is the Tollgate branch from Colchester city centre?',
        a: `The Tollgate branch sits about 3.0 miles from Head Street in a straight line. Head Street is in the city centre, with many bus routes stopping nearby. Stane Leisure Park lies on London Road toward Stanway on the western side. Choose Head Street if you prefer to arrive by bus or Park and Ride.`,
      },
    ],
  },

  coleraine: {
    h1: "Nando's Coleraine | Address, Opening Times and Directions",
    title: "Nando's Coleraine | Address, Opening Times and Directions",
    keyword: "Nando's Coleraine",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/coleraine',
      'https://nandos.co.uk/explore/blog/new-opening-coleraine',
      'https://www.dunelm.com/stores/coleraine',
    ],
    intro: `Riverside Retail Park is a handy stop on trips along the north coast. This Nando's Coleraine guide covers the unit address, opening hours and free parking. It also explains Translink buses, the railway station and other Northern Ireland branches. Every day opens at 11:30am, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Coleraine? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 22 at Riverside Retail Park in Coleraine, County Londonderry. Use the postcode BT51 3QQ to reach the retail park entrance by car.`,
          `Riverside Retail Park holds several large stores alongside the restaurant. The street map above shows the park and the roads leading into Coleraine.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 22, Riverside Retail Park, Coleraine'],
            ['Postcode', 'BT51 3QQ'],
            ['Phone', '028 7044 1053'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Riverside Retail Park',
        p: [
          `Riverside Retail Park collection orders can be placed through the Nando's app or website. Choose the Coleraine restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes around Coleraine, with fees depending on your postcode. Check our [Nando's menu and prices for north coast diners](/) page first.`,
        ],
      },
      {
        h: 'Coleraine Train Station and the Retail Park',
        p: [
          `Nando's says Coleraine train station is about a ten minute drive from the restaurant. That distance makes a taxi or bus more practical than walking for most people.`,
          `Check Translink for current Northern Ireland Railways times into Coleraine station. Plan the onward journey to Riverside Retail Park before you set off.`,
        ],
      },
      {
        h: 'Translink Buses to Riverside Retail Park',
        p: [
          `Nando's says the 319 bus stops right at Riverside, close to the restaurant. A nearby store page lists the 319c instead, plus 116d and 117 services nearby.`,
          `Those route details differ between sources, so check Translink before travelling. Evening and Sunday services can run less often than weekday daytime buses.`,
        ],
      },
      {
        h: 'Driving to Riverside Retail Park in Coleraine',
        p: [
          `Drivers can enter BT51 3QQ to reach Riverside Retail Park in Coleraine. The retail park suits visitors driving in from the north coast towns and villages.`,
          `Weekend shopping can make the retail park busier, especially on Saturday afternoons. Allow a few extra minutes if you have a Coleraine collection time booked.`,
        ],
      },
      {
        h: 'Free Parking at Riverside Retail Park',
        p: [
          `Nando's says there is free parking at Riverside Retail Park for drivers visiting the restaurant. Spaces are shared with the other stores across the retail park.`,
          `Check signs on arrival in case the park sets time limits for visitors. Blue Badge holders should look for marked bays close to the Coleraine restaurant entrance.`,
        ],
      },
      {
        h: 'Halal Status at the Riverside Retail Park Branch',
        p: [
          `The Riverside Retail Park restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other Northern Ireland branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Coleraine restaurant. Staff on 028 7044 1053 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Coleraine Opening Times Throughout the Week',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at Riverside Retail Park. Coleraine opens at that same time from Wednesday to Friday, closing at 10:30pm.`,
          `Saturday and Sunday both open from 11:30am until 10pm at the Coleraine restaurant. We checked these County Londonderry hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'How to Phone the Riverside Retail Park Team',
        p: [
          `Ring 028 7044 1053 to speak with the team at Unit 22, Riverside Retail Park. The official Nando's page for the Coleraine branch lists this phone number.`,
          `Ask Riverside staff about allergens directly, since recipes and suppliers can change. Keep your order reference handy if you call about a Coleraine collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Coleraine",
        p: [
          `[Derry](/locations/derry/) in the Richmond Shopping Centre is about 27.0 miles away in a straight line. Antrim Junction sits roughly 32.1 miles south east of Coleraine.`,
          `Belfast Abbey Centre in Newtownabbey is about 44.0 miles from Riverside Retail Park. Belfast the O2 at Queens Quay lies around 46.7 miles from Coleraine.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Riverside Retail Park in Coleraine?',
        a: `Yes, Nando's says the retail park offers free parking for drivers visiting the restaurant. Spaces are shared with other stores across Riverside Retail Park in Coleraine. Check signs on arrival, as time limits can apply at busy shopping times. Blue Badge holders will usually find marked bays near the Riverside entrances.`,
      },
      {
        q: 'Which bus stops near the Coleraine restaurant?',
        a: `Nando's says the 319 bus stops right at Riverside, close to the restaurant door. A nearby store page lists the 319c, 116d and 117 as local services instead. Those details differ, so check Translink journey planner before you travel. Evening buses in Coleraine may run less often than daytime services.`,
      },
      {
        q: 'How far is the Coleraine branch from the railway station?',
        a: `Nando's describes Coleraine train station as about a ten minute drive from the restaurant. Walking that distance would take much longer, so most visitors drive or take a bus. Translink runs Northern Ireland Railways services into Coleraine station each day. Check current train times before planning your trip to Riverside Retail Park.`,
      },
    ],
  },

  colindale: {
    h1: "Nando's Colindale | Address, Opening Times and Directions",
    title: "Nando's Colindale | Address, Opening Times and Directions",
    keyword: "Nando's Colindale",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/colindale',
      'https://bustimes.org/stops/490005480E',
      'https://www.barnet.gov.uk/directories/council-buildings/colindale-office',
      'https://www.justpark.com/uk/parking/london/s/off-capitol-way-edgeware-road-london-nw9-0as',
    ],
    intro: `Capitol Way sits just off the Edgware Road in north west London. This Nando's Colindale guide covers the unit address and daily opening hours. It also explains the tube walk, nearby buses and local parking options. Doors open at 11am on every day of the week, including Sunday.`,
    sections: [
      {
        h: "Where Is Nando's Colindale? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 on Capitol Way in Colindale, north west London. Use the postcode NW9 0AS, which Nando's gives for this branch on its own page.`,
          `One directory lists NW9 0DB instead, so trust the official postcode for sat navs. The street map above shows Capitol Way and the Edgware Road nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Capitol Way, Colindale'],
            ['Postcode', 'NW9 0AS'],
            ['Phone', '020 3597 0899'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Capitol Way',
        p: [
          `Capitol Way collection orders can be placed through the Nando's app or official website. Select the NW9 restaurant to check which collection times remain open today.`,
          `Delivery apps may reach homes around Colindale and Hendon, with fees set by postcode. Browse our [Nando's prices page for NW9 diners](/) before you choose a meal.`,
        ],
      },
      {
        h: 'Walking From Colindale Tube Station to Capitol Way',
        p: [
          `Colindale station on the Edgware branch of the Northern line serves this part of NW9. A Barnet Council page puts it five to eight minutes from a council office.`,
          `That office is a different site, so treat the walk time as rough. Check the TfL journey planner for the exact route to Capitol Way.`,
        ],
      },
      {
        h: 'Bus Stops Serving Colindale Superstores',
        p: [
          `A timetable site lists Colindale Superstores, Stop CP, on Capitol Way near the restaurant. Routes 292 and 303 are shown calling at that stop during the day.`,
          `Other routes run along the Edgware Road, a short walk from Capitol Way. Check TfL live arrivals for current times before travelling to the NW9 branch.`,
        ],
      },
      {
        h: 'Driving to Capitol Way Off the Edgware Road',
        p: [
          `Capitol Way leads off the Edgware Road, a main route through Colindale and Kingsbury. Drivers can use NW9 0AS to find the restaurant and the nearby superstores.`,
          `Check the TfL website for London road charges that may apply to your car. Traffic on the Edgware Road can build during weekday rush hours and weekends.`,
        ],
      },
      {
        h: 'Parking Options Near the NW9 Restaurant',
        p: [
          `We found no official Nando's statement about parking at the Capitol Way restaurant. A parking app lists bookable spaces at the Asda car park off Capitol Way.`,
          `That listing is a third party service, so read its terms carefully before booking. Barnet Council explains parking controls on the streets around Colindale.`,
        ],
      },
      {
        h: 'Halal Status at the Capitol Way Branch',
        p: [
          `The Capitol Way restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other north London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the NW9 restaurant. Staff on 020 3597 0899 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Colindale Opening Times Across the Week',
        p: [
          `Monday and Tuesday run from 11am to 10pm at the Capitol Way restaurant. Wednesday to Friday open at 11am too, but close later at 10:30pm.`,
          `Saturday and Sunday both trade from 11am until 10pm in Colindale. We checked these NW9 hours in November 2026, so confirm any bank holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Capitol Way Team',
        p: [
          `Ring 020 3597 0899 to reach the restaurant team at Unit 2, Capitol Way. That number is listed on the official Nando's page for the Colindale branch.`,
          `Capitol Way staff can explain allergens, since recipes and suppliers sometimes change. Keep your order details handy when calling about an NW9 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Colindale",
        p: [
          `[Kingsbury](/locations/kingsbury/) at Kingsbury Circle is about 1.1 miles away in a straight line. Edgware on Station Road sits roughly 1.5 miles north of Capitol Way.`,
          `Brent Cross Shopping Centre in Hendon is about 2.0 miles from the NW9 restaurant. Stanmore on The Broadway lies around 2.7 miles away to the north west.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which tube station is closest to the Colindale restaurant?',
        a: `Colindale station on the Edgware branch of the Northern line is the nearest tube stop. A council page gives a five to eight minute walk to a nearby office. Walking times to Capitol Way may differ slightly from that estimate. Use the TfL journey planner to check the route before you travel.`,
      },
      {
        q: 'Which buses stop near Capitol Way in Colindale?',
        a: `A timetable site lists Colindale Superstores, Stop CP, on Capitol Way near the restaurant. Routes 292 and 303 are shown as serving that particular Capitol Way stop. More routes run along the nearby Edgware Road through Colindale and Kingsbury. Check TfL live arrivals for current times before you head to NW9.`,
      },
      {
        q: 'What time does the Colindale branch open on Sunday?',
        a: `The Colindale branch opens at 11am on Sunday and closes at 10pm that evening. Saturday follows the same hours, giving a long window for weekend meals. Wednesday to Friday close a little later at 10:30pm for midweek diners. Check the official Nando's page before bank holidays, when Capitol Way hours may change.`,
      },
    ],
  },

  'colliers-wood': {
    h1: "Nando's Colliers Wood | Address, Opening Times and Directions",
    title: "Nando's Colliers Wood | Address, Opening Times and Directions",
    keyword: "Nando's Colliers Wood",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/colliers-wood',
      'https://www.nandos.ie/restaurants/colliers-wood',
      'https://www.openingtimesin.uk/nandos-colliers-wood',
    ],
    intro: `The Tandem Centre mixes shopping and food in Colliers Wood, south west London. This Nando's Colliers Wood guide covers the address, opening hours and free parking window. It also explains buses, tube stations and the nearby Wimbledon and Tooting branches. Every day opens at 11:30am here, including Saturday and Sunday.`,
    sections: [
      {
        h: "Where Is Nando's Colliers Wood? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 12 of the Tandem Centre on Tandem Way, Colliers Wood. Use the postcode SW19 2TY to find the Tandem Centre car park entrance.`,
          `Nando's places the branch about five minutes on foot from Priory Retail Park. The street map above shows Tandem Way and the surrounding south London roads.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 12, Tandem Centre, Tandem Way, Colliers Wood'],
            ['Postcode', 'SW19 2TY'],
            ['Phone', '020 8646 8562'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From the Tandem Centre',
        p: [
          `Tandem Centre collection orders run through the Nando's app and official website. Choose the Colliers Wood restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes around Merton and Tooting, with fees set by postcode. Review our [Nando's menu and calorie list for SW19](/) before ordering anything.`,
        ],
      },
      {
        h: 'Tube Stations Near the Tandem Centre',
        p: [
          `One directory puts Colliers Wood tube station about 1,660 feet from the restaurant. South Wimbledon station is listed further away, at roughly 3,820 feet.`,
          `Both stations sit on the Northern line, which links Colliers Wood with central London. Check TfL for current tube times before heading over to Tandem Way.`,
        ],
      },
      {
        h: 'Bus Routes to Runnymede Stop H',
        p: [
          `Nando's says routes 152, 200 and 655 stop at Runnymede, Stop H, nearby. From that stop, the Tandem Centre restaurant is about a two minute walk away.`,
          `Other directories list further routes nearby, including the 57, 131 and 219. Check TfL live arrivals for Runnymede before you set off for SW19.`,
        ],
      },
      {
        h: 'Driving to the Tandem Centre in Colliers Wood',
        p: [
          `Drivers can enter SW19 2TY to reach the Tandem Centre car park on Tandem Way. Signs on the approach roads point toward the centre and its car park.`,
          `Check the TfL website for any London road charges that apply to your vehicle. Weekend shopping traffic can slow roads around the nearby retail parks.`,
        ],
      },
      {
        h: 'Free Three Hour Parking at the Tandem Centre',
        p: [
          `Nando's says the Tandem Centre offers free parking for up to three hours. That limit suits a meal plus a short shopping trip at the centre.`,
          `Longer stays may bring charges or penalties, so watch the time carefully. Read the Tandem Centre car park signs when you arrive for any updated rules.`,
        ],
      },
      {
        h: 'Halal Status for the Tandem Centre Restaurant',
        p: [
          `The Tandem Centre restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other south west London branches.`,
          `Use nandos.co.uk/halal to confirm the current position for the Colliers Wood restaurant. Staff on 020 8646 8562 can also answer questions before you travel.`,
        ],
      },
      {
        h: 'Colliers Wood Opening Times Through the Week',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at the Tandem Centre restaurant. Wednesday to Friday stay open later, until 10:30pm, with the same start time.`,
          `Saturday and Sunday both run from 11:30am to 10pm at Tandem Way. We checked these SW19 hours in November 2026, so confirm bank holiday changes online.`,
        ],
      },
      {
        h: 'How to Contact the Tandem Centre Team',
        p: [
          `Call 020 8646 8562 to speak with staff at Unit 12, Tandem Centre. That number appears on the official Nando's page for the Colliers Wood branch.`,
          `Ask Tandem Centre staff about allergens directly, as recipes and suppliers can change. Keep your order reference nearby when calling about an SW19 collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Colliers Wood",
        p: [
          `[Wimbledon](/locations/wimbledon/) on Russell Road is about 1.1 miles away in a straight line. Tooting on Upper Tooting Road sits roughly 1.3 miles from the Tandem Centre.`,
          `Balham on Balham High Road is about 2.5 miles to the north east. Streatham on The High Parade lies around 2.6 miles from the Colliers Wood restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Tandem Centre in Colliers Wood?',
        a: `Yes, Nando's says the Tandem Centre offers free parking for up to three hours. That window suits most meals, with time left for a little shopping afterwards. Staying longer may lead to charges, so keep an eye on the clock. Check the car park signs on arrival for any updated Tandem Centre rules.`,
      },
      {
        q: 'Which bus stop is nearest to the Colliers Wood restaurant?',
        a: `Nando's names Runnymede, Stop H, as the nearest stop for this restaurant. Routes 152, 200 and 655 call there, with a two minute walk to the door. Other routes such as the 57, 131 and 219 run through Colliers Wood too. Check TfL live arrivals before travelling, as services can change.`,
      },
      {
        q: 'How far is the Tandem Centre from Colliers Wood tube station?',
        a: `One directory puts Colliers Wood tube station about 1,660 feet from the restaurant. South Wimbledon station is listed further away, at about 3,820 feet. Both stations are on the Northern line, which runs into central London. Use the TfL journey planner to check the best walking route to Tandem Way.`,
      },
    ],
  },

  corby: {
    h1: "Nando's Corby | Address, Opening Times and Directions",
    title: "Nando's Corby | Address, Opening Times and Directions",
    keyword: "Nando's Corby",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/corby',
      'https://www.openingtimesin.uk/nandos-corby',
      'https://bustimes.org/stops/305000075SH',
    ],
    intro: `The Leisure Quarter on George Street pairs a film night with dinner in Corby. This Nando's Corby guide covers the unit address, opening hours and nearby bus stops. It also explains parking and other Northamptonshire branches within reach. Sunday closes at 4pm, so plan any weekend evening meals for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Corby? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 of the Leisure Quarter on George Street, Corby. Use the postcode NN17 1QG when planning your route into the town centre.`,
          `Nando's says the branch is right next door to the Savoy Cinema. The street map above shows George Street and the Leisure Quarter around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Leisure Quarter, George Street, Corby'],
            ['Postcode', 'NN17 1QG'],
            ['Phone', '01536 205709'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at the Leisure Quarter',
        p: [
          `Leisure Quarter collection orders can be placed through the Nando's app or official website. Pick the George Street restaurant to see the collection times available today.`,
          `Delivery apps may cover homes across Corby, with fees based on your exact postcode. Check our [Nando's menu and price guide for Corby](/) before you order.`,
        ],
      },
      {
        h: 'Walking and Train Travel to George Street',
        p: [
          `George Street sits in Corby town centre, so many local visitors simply walk there. We could not confirm a walking time from Corby railway station.`,
          `Check National Rail Enquiries for train times into Corby before you set off. A map app can then plot the walking route to the Leisure Quarter.`,
        ],
      },
      {
        h: 'Bus Stops on George Street in Corby',
        p: [
          `A timetable site lists George Street, Stop G, as served by X4, 14 and 15. Another directory names George Street, Stop A, among the closest stops too.`,
          `Route lists differ between sources, so check Traveline before you travel. Evening buses in Corby may run less often after the dinner period.`,
        ],
      },
      {
        h: 'Driving to the Leisure Quarter in Corby',
        p: [
          `Drivers can enter NN17 1QG to reach George Street and the Leisure Quarter. Cinema showings can make the area busier in the early evening.`,
          `Allow a few extra minutes if you are combining dinner with a Savoy Cinema film. Town centre signs point drivers toward the public car parks nearby.`,
        ],
      },
      {
        h: 'Parking Around the George Street Restaurant',
        p: [
          `We found no published parking details for the Leisure Quarter restaurant itself. North Northamptonshire Council lists its Corby town centre car parks online.`,
          `Check that page for current charges and opening times before you drive in. Signs at each Corby car park show any time limits and Blue Badge bays.`,
        ],
      },
      {
        h: 'Halal Status at the Leisure Quarter Branch',
        p: [
          `The Leisure Quarter restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may cover other Midlands branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Corby restaurant. Staff on 01536 205709 can also answer any questions you may have.`,
        ],
      },
      {
        h: 'Corby Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at the George Street restaurant. Wednesday to Friday keep the same start but close later at 10:30pm.`,
          `Saturday trades from 11:30am to 10pm, while Sunday finishes early at 4pm. We checked these Corby hours in November 2026, so confirm bank holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Leisure Quarter Team',
        p: [
          `Ring 01536 205709 to reach the restaurant team at the Leisure Quarter. That number is listed on the official Nando's page for this George Street branch.`,
          `Leisure Quarter staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details ready when calling about a Corby collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Corby",
        p: [
          `[Kettering](/locations/kettering/) at Kettering Retail Park is about 7.8 miles away in a straight line. Rushden Lakes on South Way sits roughly 13.3 miles south east of Corby.`,
          `Northampton on Wood Hill is about 19.1 miles from the Leisure Quarter. Peterborough Hampton at Cygnet Park lies around 19.2 miles away to the north east.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'What is next to the Corby restaurant?',
        a: `Nando's says the Corby restaurant sits right next door to the Savoy Cinema. Both venues are part of the Leisure Quarter on George Street in the town centre. That makes the branch a simple choice for a meal before or after a film. The street map on this page shows the Leisure Quarter layout.`,
      },
      {
        q: 'Which buses stop near the Leisure Quarter in Corby?',
        a: `A timetable site shows routes X4, 14 and 15 calling at George Street, Stop G. Another directory names George Street, Stop A, as a nearby option too. Those lists come from third party sites, so details may change over time. Check Traveline for current Corby routes and times before you travel.`,
      },
      {
        q: 'What time does the Corby branch close on Sunday?',
        a: `The Corby branch closes at 4pm on Sunday after opening at 11:30am. Sunday visits work best for lunch rather than an evening film and dinner. Wednesday to Friday stay open latest, with closing at 10:30pm each night. Check the official Nando's page before bank holidays, when George Street hours may change.`,
      },
    ],
  },

  'covent-garden': {
    h1: "Nando's Covent Garden | Address, Opening Times and Directions",
    title: "Nando's Covent Garden | Address, Opening Times and Directions",
    keyword: "Nando's Covent Garden",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/covent-garden',
      'https://www.openingtimesin.uk/nandos-covent-garden',
    ],
    intro: `Chandos Place sits between Charing Cross and the theatres of the West End. This Nando's Covent Garden guide covers the address, opening hours and station walks. It also explains buses, parking and other central London branches nearby. Doors open at 11am every day, which suits a pre theatre lunch.`,
    sections: [
      {
        h: "Where Is Nando's Covent Garden? Address, Postcode and Map",
        p: [
          `The restaurant sits at 66 to 68 Chandos Place in Covent Garden, central London. Use the postcode WC2N 4HG when searching for Chandos Place on your phone.`,
          `Chandos Place runs close to Charing Cross station and the busy West End streets. The street map above shows the restaurant and the nearby stations.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '66 to 68 Chandos Place, Covent Garden, London'],
            ['Postcode', 'WC2N 4HG'],
            ['Phone', '020 7836 4719'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Chandos Place',
        p: [
          `Chandos Place collection orders can be placed through the Nando's app or official website. Choose the WC2 restaurant to see collection slots still open today.`,
          `Delivery apps may reach homes and offices around the West End, with fees by postcode. See our [Nando's menu costs for West End diners](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Charing Cross and Leicester Square',
        p: [
          `Nando's says the restaurant is about a three minute walk from Charing Cross station. Leicester Square and Covent Garden tube stations are each about five minutes away.`,
          `Those stations serve the Northern, Piccadilly and Bakerloo lines, plus mainline trains. Check TfL or National Rail Enquiries for current services before travelling.`,
        ],
      },
      {
        h: 'Buses Around Charing Cross and the Strand',
        p: [
          `We could not confirm the closest bus stop to Chandos Place from official sources. Many routes run through Trafalgar Square and along the Strand nearby.`,
          `Use the TfL journey planner to find a route from your starting point. TfL live arrivals show current times for each stop around Charing Cross.`,
        ],
      },
      {
        h: 'Driving Into Covent Garden and the West End',
        p: [
          `Driving into Covent Garden is slow, and parking near Chandos Place is very limited. Most diners arrive by tube, train or bus instead of by car.`,
          `Check the TfL website for road charges that apply to central London trips. Westminster City Council explains parking rules on streets around Covent Garden.`,
        ],
      },
      {
        h: 'Parking Options Near Chandos Place',
        p: [
          `We found no car park belonging to the Chandos Place restaurant itself. Street parking in Covent Garden is controlled by Westminster City Council rules.`,
          `Some West End drivers prefer booking a space in advance through a parking app. Read every sign carefully, as West End restrictions often run into the evening.`,
        ],
      },
      {
        h: 'Halal Status at the Chandos Place Branch',
        p: [
          `The Chandos Place restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may include other West End branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the WC2 restaurant. Staff on 020 7836 4719 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Covent Garden Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11am to 10pm at the Chandos Place restaurant. Wednesday to Friday also open at 11am, then close at 10:30pm.`,
          `Saturday and Sunday both run from 11am to 10pm in Covent Garden. We checked these WC2 hours in November 2026, so confirm bank holiday changes online.`,
        ],
      },
      {
        h: 'How to Phone the Chandos Place Team',
        p: [
          `Call 020 7836 4719 to speak with staff at 66 to 68 Chandos Place. That number is listed on the official Nando's page for the Covent Garden branch.`,
          `Ask Chandos Place staff about allergens each visit, since recipes and suppliers can change. Keep your order reference handy if you ring about a WC2 collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Covent Garden",
        p: [
          `[Soho](/locations/soho/) on Frith Street is about 0.4 miles away in a straight line. Holborn on Southampton Place sits roughly 0.5 miles from Chandos Place.`,
          `Glasshouse Street in Soho is about 0.6 miles away in a straight line. Berners Street in Fitzrovia is also about 0.6 miles from the WC2 restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is closest to the Covent Garden restaurant?',
        a: `Nando's says Charing Cross station is about a three minute walk from Chandos Place. Leicester Square and Covent Garden tube stations are each about five minutes away. Those stations cover the Northern, Piccadilly and Bakerloo lines plus mainline trains. Check TfL for current services before travelling into the West End.`,
      },
      {
        q: 'Can I park near Chandos Place in Covent Garden?',
        a: `Parking near Chandos Place is limited, and the restaurant has no car park. Westminster City Council controls street parking around Covent Garden with strict rules. Some drivers book private spaces in advance through parking apps before travelling. Public transport is usually the simpler choice for a West End meal on Chandos Place.`,
      },
      {
        q: 'What time does the Covent Garden branch open?',
        a: `The Covent Garden branch opens at 11am on every day of the week. Most days close at 10pm, while Wednesday to Friday stay open until 10:30pm. That early start suits lunch before a matinee at nearby West End theatres. Check the official Nando's page before bank holidays, when Chandos Place hours may change.`,
      },
    ],
  },

  'coventry-arena': {
    h1: "Nando's Coventry Arena | Address, Opening Times and Directions",
    title: "Nando's Coventry Arena | Address, Opening Times and Directions",
    keyword: "Nando's Coventry Arena",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/coventry-arena',
      'https://arenashopping.com/find-us',
    ],
    intro: `Arena Shopping Park sits beside the stadium on the north side of Coventry. This Nando's Coventry Arena guide covers the address, opening hours and parking rules. It also explains the station walk, bus routes and match day limits. Sunday closes early at 3pm, so plan weekend dinners for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Coventry Arena? Address, Postcode and Map",
        p: [
          `The restaurant occupies Mall Units 1 and 2 at Arena Shopping Park on Classic Drive. The restaurant postcode is CV6 6AS, on the north side of Coventry.`,
          `The shopping park gives CV6 6LN as the sat nav code for parking. The street map above shows Classic Drive and the stadium beside it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Mall Unit 1 & 2, Arena Shopping Park, Classic Drive, Coventry'],
            ['Postcode', 'CV6 6AS'],
            ['Phone', '024 7601 1751'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Arena Shopping Park',
        p: [
          `Arena Shopping Park collection orders run through the Nando's app and official website. Select the Classic Drive restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes across north Coventry, with fees set by postcode. Look through our [Nando's food prices for Coventry diners](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Coventry Arena Station',
        p: [
          `Nando's says the restaurant is a short walk from Coventry Arena railway station. The stadium next door is listed at about ten minutes on foot.`,
          `Check National Rail Enquiries for trains to Coventry Arena before you travel. Event days can bring big crowds, so allow extra time at the station.`,
        ],
      },
      {
        h: 'Bus Routes at the Tesco Arena Shopping Park Stop',
        p: [
          `The shopping park lists services 3, 5 and 60 at its Tesco stop. Routes 78, 78A and 703 also call there on the way to University Hospital.`,
          `Service 5 runs to Coventry city centre, while 60 heads toward the University of Warwick. Check the operator website or Traveline for current Coventry bus timetables.`,
        ],
      },
      {
        h: 'Driving to Classic Drive and Arena Shopping Park',
        p: [
          `Drivers should enter CV6 6LN, which the shopping park gives for its car park entrance. Classic Drive sits beside the stadium on the northern edge of Coventry.`,
          `Match and event days bring heavy traffic and different parking rules around the site. Check fixtures before travelling if you want a quieter Arena Shopping Park visit.`,
        ],
      },
      {
        h: 'Parking Rules at Arena Shopping Park',
        p: [
          `The shopping park offers free parking with a five hour limit on normal days. On match days the free stay drops to two hours for most visitors.`,
          `Proof of a £50 spend with park retailers allows longer match day parking. Drivers can also buy stadium parking in advance through the arena website.`,
        ],
      },
      {
        h: 'Halal Status at the Classic Drive Restaurant',
        p: [
          `The Classic Drive restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other West Midlands branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Arena Shopping Park site. Staff on 024 7601 1751 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Coventry Arena Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at Arena Shopping Park. Wednesday to Friday keep the same start and close later at 10:30pm.`,
          `Saturday runs from 11:30am to 10pm, but Sunday closes very early at 3pm. We checked these Classic Drive hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Arena Shopping Park Team',
        p: [
          `Ring 024 7601 1751 to reach staff at Arena Shopping Park. That number is listed on the official Nando's page for the Coventry Arena branch.`,
          `Classic Drive staff can explain allergens on request, since recipes and suppliers can change. Keep your order details ready when calling about a north Coventry collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Coventry Arena",
        p: [
          `[Coventry City](/locations/coventry-city/) at the Ribbon Factory is about 2.5 miles away in a straight line. Coventry Showcase on Gielgud Way sits roughly 2.7 miles from Classic Drive.`,
          `Birmingham Resorts World on Pendigo Way is about 9.5 miles to the west. Rugby at Elliott's Field Shopping Park lies around 10.5 miles from Arena Shopping Park.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Arena Shopping Park in Coventry?',
        a: `Yes, the shopping park offers free parking with a five hour limit on normal days. On match days the free stay drops to two hours for most shoppers. A minimum £50 spend with park retailers lets you stay longer on those days. You can also prebook stadium parking through the arena website.`,
      },
      {
        q: 'How do I reach the Coventry Arena restaurant by train?',
        a: `Nando's says the restaurant is a short walk from Coventry Arena railway station. Trains serve that station from Coventry and nearby towns throughout the day. Check National Rail Enquiries for current times before you set off. Event days can bring big crowds, so leave extra time for your journey home.`,
      },
      {
        q: 'What time does the Coventry Arena branch close on Sunday?',
        a: `The Coventry Arena branch closes at 3pm on Sunday after opening at 11:30am. That short window makes Sunday a lunch only option at Classic Drive. Wednesday to Friday stay open latest, with doors closing at 10:30pm each night. Check the official Nando's page before bank holidays, when Arena hours may change.`,
      },
    ],
  },

  'coventry-city': {
    h1: "Nando's Coventry City | Address, Opening Times and Directions",
    title: "Nando's Coventry City | Address, Opening Times and Directions",
    keyword: "Nando's Coventry City",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/coventry-city',
      'https://www.coventry.gov.uk/directory-record/49426/trinity-street',
      'https://www.justpark.com/uk/parking/coventry/nandos',
    ],
    intro: `The Ribbon Factory on Trinity Street sits close to the cathedral and the university. This Nando's Coventry City guide covers the address, opening hours and bus stops. It also explains the station walk, parking and other branches around Coventry. Sunday closes at 3pm, so plan weekend dinners for Saturday instead.`,
    sections: [
      {
        h: "Where Is Nando's Coventry City? Address, Postcode and Map",
        p: [
          `The restaurant sits at 1 to 6 Ribbon Factory on Trinity Street, central Coventry. Use the postcode CV1 1FE when searching for the Trinity Street entrance.`,
          `Nando's says Coventry Cathedral is about two minutes away, and the university about three. The street map above shows Trinity Street and the nearby city centre.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '1 to 6 Ribbon Factory, Trinity Street, Coventry'],
            ['Postcode', 'CV1 1FE'],
            ['Phone', '024 7663 4992'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Trinity Street',
        p: [
          `Trinity Street collection orders can be placed through the Nando's app or official website. Select the Ribbon Factory restaurant to check collection times open today.`,
          `Delivery apps may reach homes and student halls across central Coventry, with fees by postcode. Browse our [Nando's menu guide for Coventry students](/) before ordering.`,
        ],
      },
      {
        h: 'Walking From Coventry Station to the Ribbon Factory',
        p: [
          `Nando's puts Coventry railway station about fifteen minutes on foot from the restaurant. The walk crosses the city centre toward the cathedral quarter and Trinity Street.`,
          `Check National Rail Enquiries for current trains into Coventry before you travel. A map app can show the most direct walking route through the centre.`,
        ],
      },
      {
        h: 'Bus Routes Stopping on Corporation Street',
        p: [
          `Nando's says routes 20, 20A, 20B, 56, 57 and 148 stop on Corporation Street. From those stops, the restaurant is about a five minute walk away.`,
          `A council city centre map also shows bus stands near Hales Street and Trinity Street. Check Transport for West Midlands for current Coventry timetables and stands.`,
        ],
      },
      {
        h: 'Driving Into Coventry City Centre',
        p: [
          `Coventry city centre sits inside a ring road, with several council car parks nearby. Driving right up to Trinity Street itself is not practical for most visitors.`,
          `Park in a city centre car park and walk the final minutes to Trinity Street. Allow extra time during busy shopping weekends and university events.`,
        ],
      },
      {
        h: 'Parking Near Trinity Street in Coventry',
        p: [
          `We found no car park attached to the Ribbon Factory restaurant itself. Disabled bays on Trinity Street are for Blue Badge holders only from 8am to 6pm.`,
          `A parking site notes that on street spaces are often easier to find after 6pm. Check Coventry City Council pages for current car park charges before you travel.`,
        ],
      },
      {
        h: 'Halal Status at the Ribbon Factory Branch',
        p: [
          `The Ribbon Factory restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Coventry branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Trinity Street restaurant. Staff on 024 7663 4992 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Coventry City Opening Times on Each Day',
        p: [
          `Monday and Tuesday run from 11am to 10pm at the Ribbon Factory restaurant. Wednesday to Friday open at 11am as well and close later at 10:30pm.`,
          `Saturday trades from 11am to 10pm, while Sunday closes early at 3pm on Trinity Street. We checked these city centre hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Trinity Street Team',
        p: [
          `Call 024 7663 4992 to reach staff at the Ribbon Factory on Trinity Street. That number appears on the official Nando's page for the Coventry city centre branch.`,
          `Ribbon Factory staff can explain allergens, since recipes and suppliers can change. Keep your order details ready when calling about a Trinity Street collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Coventry City Centre",
        p: [
          `[Coventry Arena](/locations/coventry-arena/) on Classic Drive is about 2.5 miles away in a straight line. Coventry Showcase on Gielgud Way sits roughly 3.8 miles from Trinity Street.`,
          `Leamington Spa at Regent Court is about 8.3 miles to the south. Birmingham Resorts World on Pendigo Way lies around 9.2 miles from the Ribbon Factory.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which buses stop near the Coventry City restaurant?',
        a: `Nando's says routes 20, 20A, 20B, 56, 57 and 148 stop on Corporation Street. The restaurant is about a five minute walk from those Corporation Street stops. A council map also shows bus stands near Hales Street and Trinity Street. Check Transport for West Midlands for current routes before travelling into the city.`,
      },
      {
        q: 'How far is Trinity Street from Coventry railway station?',
        a: `Nando's describes the walk from Coventry station as about fifteen minutes on foot. The route crosses the city centre toward the cathedral and the Ribbon Factory. Buses also link the station area with Corporation Street, five minutes from the door. Use a map app to choose the most direct path on the day.`,
      },
      {
        q: 'What time does the Coventry City branch close on Sunday?',
        a: `The Coventry City branch closes at 3pm on Sunday after opening at 11am. That short window suits a Sunday lunch rather than an evening meal. Wednesday to Friday stay open the latest, with closing time at 10:30pm. Check the official Nando's page before bank holidays, when Ribbon Factory hours may change.`,
      },
    ],
  },

  'coventry-showcase': {
    h1: "Nando's Coventry Showcase | Address, Opening Times and Directions",
    title: "Nando's Coventry Showcase | Address, Opening Times and Directions",
    keyword: "Nando's Coventry Showcase",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/coventry-showcase',
      'https://www.openingtimesin.uk/nandos-walsgrave',
    ],
    intro: `Gielgud Way in Walsgrave pairs a cinema trip with dinner in east Coventry nicely. This Nando's Coventry Showcase guide covers the address and its simple daily hours. It also explains local buses, parking and the nearest other branches. The restaurant opens from 11:30am to 10pm on every day.`,
    sections: [
      {
        h: "Where Is Nando's Coventry Showcase? Address, Postcode and Map",
        p: [
          `The restaurant sits on Gielgud Way in Walsgrave, on the eastern edge of Coventry. Nando's places it just behind the Showcase Cinema on the same leisure site.`,
          `Use the postcode CV2 2SZ when planning a route to Gielgud Way. The street map above shows the cinema site and the roads around Walsgrave.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Gielgud Way, Walsgrave, Coventry'],
            ['Postcode', 'CV2 2SZ'],
            ['Phone', '024 7661 4781'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Gielgud Way',
        p: [
          `Gielgud Way collection orders run through the Nando's app and official website. Choose the Walsgrave restaurant to see which collection slots remain open today.`,
          `Delivery apps may cover homes across east Coventry, with fees set by your postcode. Read our [Nando's menu prices for Walsgrave visitors](/) page before you order.`,
        ],
      },
      {
        h: 'Getting to Walsgrave Without a Car',
        p: [
          `We could not confirm a walking time from any railway station to Gielgud Way. The site lies on the edge of Coventry, so buses suit most car free visitors.`,
          `Rail travellers can check National Rail Enquiries for trains into Coventry first. Then plan an onward bus toward Walsgrave and the Showcase Cinema.`,
        ],
      },
      {
        h: 'Bus Stops Near the Showcase Cinema',
        p: [
          `One directory names Olivier Way, by the Showcase Cinema and Megabowl, as a nearby stop. It also lists Eden Road and Parkway Island stops close to the site.`,
          `That directory says routes 8, 78 and 78A serve those stops near Gielgud Way. Check Transport for West Midlands before travelling, as third party lists can date.`,
        ],
      },
      {
        h: 'Driving to Gielgud Way in Walsgrave',
        p: [
          `Drivers can enter CV2 2SZ to reach Gielgud Way and the Showcase Cinema site. The leisure site sits on the eastern side of Coventry near Walsgrave.`,
          `Film start times can make the roads busier in the early evening. Allow a few extra minutes if you are booking a meal before a cinema showing.`,
        ],
      },
      {
        h: 'Parking at the Walsgrave Cinema Site',
        p: [
          `We found no official statement on parking for the Gielgud Way restaurant. Cinema and leisure sites like this one usually share a car park between venues.`,
          `Read the signs on arrival for any time limits or charges that apply. Blue Badge holders should look for marked bays near the Walsgrave restaurant door.`,
        ],
      },
      {
        h: 'Halal Status at the Gielgud Way Restaurant',
        p: [
          `The Gielgud Way restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may cover other Coventry restaurants.`,
          `Check nandos.co.uk/halal to confirm the current position for the Walsgrave site. The team on 024 7661 4781 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Coventry Showcase Opening Times Every Day',
        p: [
          `This Walsgrave restaurant keeps the same hours on every day of the week. Doors open at 11:30am and close at 10pm from Monday to Sunday.`,
          `Those steady hours make planning a meal around film times simple. We checked these Gielgud Way hours in November 2026, so confirm holiday dates online.`,
        ],
      },
      {
        h: 'Phone Number for the Walsgrave Team',
        p: [
          `Ring 024 7661 4781 to speak with staff at the Gielgud Way restaurant in Walsgrave. That number is listed on the official Nando's page for this branch.`,
          `Walsgrave staff can explain allergens, as recipes and suppliers sometimes change. Keep your order reference ready when calling about an east Coventry collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Walsgrave",
        p: [
          `[Coventry Arena](/locations/coventry-arena/) at Arena Shopping Park is about 2.7 miles away in a straight line. Coventry City at the Ribbon Factory sits roughly 3.8 miles from Gielgud Way.`,
          `Rugby at Elliott's Field Shopping Park is about 7.9 miles to the east. Leamington Spa at Regent Court lies around 11.0 miles from the Walsgrave restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is the Coventry Showcase restaurant?',
        a: `The restaurant sits on Gielgud Way in Walsgrave, just behind the Showcase Cinema. Use the postcode CV2 2SZ to reach the leisure site on the edge of Coventry. The cinema location makes the branch a simple stop before or after a film. The street map on this page shows the site and nearby roads.`,
      },
      {
        q: 'Which buses serve Gielgud Way in Walsgrave?',
        a: `One directory lists routes 8, 78 and 78A at stops near Gielgud Way. Named stops include Olivier Way by the Showcase Cinema and Megabowl. Eden Road and Parkway Island are also listed as nearby stops for the site. Check Transport for West Midlands for current routes before travelling to Walsgrave.`,
      },
      {
        q: 'Does the Coventry Showcase branch open late on Sunday?',
        a: `Yes, the Coventry Showcase branch stays open until 10pm on Sunday evenings. Hours run from 11:30am to 10pm on every day of the week here. That steady pattern makes it easy to plan a meal around Sunday films. Check the official Nando's page before bank holidays, when Walsgrave hours may change.`,
      },
    ],
  },

  cramlington: {
    h1: "Nando's Cramlington | Address, Opening Times and Directions",
    title: "Nando's Cramlington | Address, Opening Times and Directions",
    keyword: "Nando's Cramlington",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/cramlington',
      'https://www.openingtimesin.uk/nandos-cramlington',
      'https://www.livingnorth.com/article/discover-possibilities-manor-walks-shopping-centre-leisure',
      'https://citymapper.com/newcastle/bus/bus-353',
    ],
    intro: `Manor Walks brings shopping, a cinema and restaurants together in Cramlington, Northumberland. This Nando's Cramlington guide covers the Forum Way address and opening hours. It also explains the station walk, local buses and free parking terms. Thursday to Saturday open earlier at 11am, while other days start at 11:30am.`,
    sections: [
      {
        h: "Where Is Nando's Cramlington? Address, Postcode and Map",
        p: [
          `The restaurant sits at Manor Walks Shopping and Leisure on Forum Way in Cramlington. Use the postcode NE23 6UT to reach the Manor Walks car parks.`,
          `Nando's places the branch a short walk from the Vue Cinema at Manor Walks. The street map above shows Forum Way and the surrounding town centre streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Manor Walks Shopping & Leisure, Forum Way, Cramlington'],
            ['Postcode', 'NE23 6UT'],
            ['Phone', '020 3917 5163'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Manor Walks',
        p: [
          `Manor Walks collection orders can be placed through the Nando's app or official website. Choose the Forum Way restaurant to see collection slots available today.`,
          `Delivery apps may reach homes around Cramlington, with fees depending on your postcode. Look at our [Nando's prices for Northumberland diners](/) page before ordering food.`,
        ],
      },
      {
        h: 'Walking From Cramlington Station to Manor Walks',
        p: [
          `Nando's describes the restaurant as a short walk from Cramlington railway station. That makes the train a practical option for visitors from along the line.`,
          `Check National Rail Enquiries for current Cramlington train times before setting off. Evening services may be less frequent, so plan the journey home in advance too.`,
        ],
      },
      {
        h: 'Buses to Manor Walks Stop C in Cramlington',
        p: [
          `A journey app lists Cramlington Manor Walks, Stop C, on routes 352 and 353. Route 353 runs between that stop and North Shields Transport Hub.`,
          `One directory also names Manor Walks Car Park and Dudley Lane Shops as nearby stops. Check Traveline for current Northumberland bus timetables before you travel to Manor Walks.`,
        ],
      },
      {
        h: 'Driving to Forum Way and Manor Walks',
        p: [
          `Drivers can enter NE23 6UT to reach Forum Way and the Manor Walks car parks. The centre sits in the middle of Cramlington, with signs from the main roads.`,
          `One visitor review advises arriving early at lunchtime because parking can get busy. Weekend afternoons may also bring heavier traffic around Manor Walks.`,
        ],
      },
      {
        h: 'Parking at Manor Walks Shopping and Leisure',
        p: [
          `A 2025 Living North article describes Manor Walks as offering free parking for visitors. An older newspaper report mentioned a four hour free limit with permits for longer stays.`,
          `Those terms may have changed, so read the car park signs when you arrive. Ask restaurant staff about any permit scheme if your visit runs long.`,
        ],
      },
      {
        h: 'Halal Status at the Forum Way Restaurant',
        p: [
          `The Forum Way restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other north east branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Manor Walks restaurant. Staff on 020 3917 5163 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Cramlington Opening Times Through the Week',
        p: [
          `Manor Walks opens 11:30am to 10pm on Monday and Tuesday, and Wednesday closes at 10:30pm. Thursday and Friday open earlier at 11am and close at 10:30pm in Cramlington.`,
          `Saturday runs from 11am to 10pm, and Sunday from 11:30am to 10pm. We checked these Manor Walks hours in November 2026, so confirm holiday dates online.`,
        ],
      },
      {
        h: 'Phone Number for the Manor Walks Team',
        p: [
          `Call 020 3917 5163 to reach the Manor Walks restaurant team in Cramlington. That number is listed on the official Nando's page, despite its London style code.`,
          `Forum Way staff can explain allergens, since recipes and suppliers can change. Keep your order details handy when calling about a Cramlington collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Cramlington",
        p: [
          `[Newcastle Kingston Park](/locations/newcastle-kingston-park/) on Brunton Lane is about 5.7 miles away in a straight line. Newcastle Silverlink in Wallsend sits roughly 6.2 miles from Manor Walks.`,
          `Newcastle Eldon Square is about 7.7 miles south in the city centre. Newcastle Gate on Newgate Street lies around 7.8 miles from the Cramlington restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Manor Walks in Cramlington?',
        a: `A 2025 Living North article describes Manor Walks as offering free parking for visitors. An older report mentioned a four hour free limit, with permits for longer stays. Rules can change, so check the car park signs when you arrive at Forum Way. Restaurant staff can explain any permit scheme that still applies.`,
      },
      {
        q: 'Is the Cramlington restaurant near the railway station?',
        a: `Yes, Nando's describes the Cramlington restaurant as a short walk from the station. The branch also sits near the Vue Cinema inside Manor Walks Shopping and Leisure. Check National Rail Enquiries for train times before you travel. Evening services may run less often, so plan your return journey in advance.`,
      },
      {
        q: 'What time does the Cramlington branch open on Thursday?',
        a: `The Cramlington branch opens at 11am on Thursday, half an hour earlier than Monday. Friday and Saturday also open at 11am, while other days begin at 11:30am. Thursday and Friday both close at 10:30pm for later evening diners. Check the official Nando's page before bank holidays, when Manor Walks hours may change.`,
      },
    ],
  },

  crawley: {
    h1: "Nando's Crawley | Address, Opening Times and Directions",
    title: "Nando's Crawley | Address, Opening Times and Directions",
    keyword: "Nando's Crawley",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/crawley',
      'https://www.nandos.ie/restaurants/crawley',
      'https://www.accessable.co.uk/crawley-borough-council/access-guides/nando-s',
      'https://www.justpark.com/uk/parking/crawley/crawley-leisure-park-car-park/',
    ],
    intro: `Crawley Leisure Park on London Road mixes films and food not far from Gatwick. This Nando's Crawley guide covers the unit address, opening hours and parking. It also explains the station walk, local buses and nearby Sussex branches. Saturday opens at noon, and Sunday closes early at 7pm.`,
    sections: [
      {
        h: "Where Is Nando's Crawley? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 10 at Crawley Leisure Park on London Road, West Sussex. Use the postcode RH10 8LR to reach the leisure park entrance.`,
          `Nando's places the branch opposite the Cineworld cinema at the leisure park. The street map above shows London Road and the roads around the site.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 10, Crawley Leisure Park, London Road, Crawley'],
            ['Postcode', 'RH10 8LR'],
            ['Phone', '01293 537898'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Crawley Leisure Park',
        p: [
          `Crawley Leisure Park collection orders run through the Nando's app and official website. Choose the London Road restaurant to see the collection times open today.`,
          `Delivery apps may cover homes across Crawley, with fees based on your exact postcode. Check our [Nando's menu list for Crawley diners](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Crawley Station to the Leisure Park',
        p: [
          `Nando's Ireland describes the restaurant as a short walk from Crawley railway station. That makes the train a sensible option for visitors from nearby towns.`,
          `Check National Rail Enquiries for current Crawley train times before you travel. A map app can show the walking route to London Road and Cineworld.`,
        ],
      },
      {
        h: 'Fastway Buses to Crawley Leisure Park',
        p: [
          `A parking listing says Fastway route 10 links Gatwick South Terminal with the park. That detail comes from a third party page, not from Nando's itself.`,
          `Check Metrobus or Traveline for current Crawley routes, fares and stop locations. Evening services may run less often after the dinner rush on London Road.`,
        ],
      },
      {
        h: 'Driving to London Road in Crawley',
        p: [
          `Drivers can enter RH10 8LR to reach Crawley Leisure Park on London Road. Gatwick Airport lies a short distance north, so airport traffic can affect nearby roads.`,
          `Peak cinema times on Friday and Saturday evenings can make the site busier. Allow a few spare minutes if you have a collection time booked.`,
        ],
      },
      {
        h: 'Parking at Crawley Leisure Park',
        p: [
          `An access guide says the venue has its own car park, free for users. We could not confirm that with an official leisure park statement.`,
          `Parking sites describe the main car park as sometimes full at busy times. Read the signs on arrival for any limits or rules before leaving your car.`,
        ],
      },
      {
        h: 'Halal Status at the London Road Restaurant',
        p: [
          `The London Road restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may include other Sussex branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Crawley Leisure Park site. Staff on 01293 537898 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Crawley Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at Crawley Leisure Park. Wednesday to Friday keep the same start and close half an hour later.`,
          `Saturday opens at noon until 10pm, and Sunday runs from 11:30am to 7pm. We checked these London Road hours in November 2026, so confirm holiday dates online.`,
        ],
      },
      {
        h: 'Phone Number for the Crawley Leisure Park Team',
        p: [
          `Ring 01293 537898 to reach the restaurant staff at Unit 10, Crawley Leisure Park. That number appears on the official Nando's page for the London Road branch.`,
          `Leisure park staff can explain allergens, since recipes and suppliers sometimes change. Keep your order reference ready when calling about a Crawley collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Crawley",
        p: [
          `[Gatwick South Terminal Airside](/locations/gatwick-south-terminal-airside/) is about 2.7 miles away in a straight line. That branch sits airside, so it suits departing passengers only.`,
          `Horsham on East Street is about 7.2 miles away, and Reigate about 8.2 miles. Leatherhead on Church Street in Surrey lies around 13.5 miles from Crawley Leisure Park.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Crawley Leisure Park?',
        a: `An access guide says the restaurant has use of a car park with free parking. We could not confirm those terms with an official Crawley Leisure Park statement. Parking sites also say the main car park can fill at busy times. Read the signs on arrival before leaving your car on London Road.`,
      },
      {
        q: 'How far is the Crawley restaurant from the railway station?',
        a: `Nando's Ireland describes the restaurant as a short walk from Crawley railway station. The leisure park sits on London Road, opposite the Cineworld cinema. Check National Rail Enquiries for current train times before you travel. A map app will show the easiest walking route from the station to London Road.`,
      },
      {
        q: 'What time does the Crawley branch open on Saturday?',
        a: `The Crawley branch opens at noon on Saturday, later than every other day. Saturday then runs until 10pm for evening diners at the leisure park. Sunday opens earlier at 11:30am but closes at 7pm in the evening. Check the official Nando's page before bank holidays, when London Road hours may change.`,
      },
    ],
  },

  crayford: {
    h1: "Nando's Crayford | Address, Opening Times and Directions",
    title: "Nando's Crayford | Address, Opening Times and Directions",
    keyword: "Nando's Crayford",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/crayford',
      'https://www.nandos.co.uk/blog/restaurant-refurb-crayford',
      'https://www.accessable.co.uk/next/access-guides/next-crayford-tower-retail-park',
    ],
    intro: `Tower Retail Park on Crayford Road sits close to the border between Kent and London. This Nando's Crayford guide covers the address, opening hours and bus routes. It also explains the station walk, parking and nearby Bluewater branches. Sunday closes at 5:30pm, so plan any weekend meals early.`,
    sections: [
      {
        h: "Where Is Nando's Crayford? Address, Postcode and Map",
        p: [
          `The restaurant sits at 2a Tower Retail Park on Crayford Road in Crayford. Use the postcode DA1 4LD to reach the retail park car park entrance.`,
          `Tower Retail Park holds several large stores alongside the restaurant. The street map above shows Crayford Road and the surrounding roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '2a Tower Retail Park, Crayford Road, Crayford'],
            ['Postcode', 'DA1 4LD'],
            ['Phone', '01322 554023'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Tower Retail Park',
        p: [
          `Tower Retail Park collection orders can be placed through the Nando's app or website. Select the Crayford Road restaurant to see which collection slots are open.`,
          `Delivery apps may cover homes around Crayford and Dartford, with fees set by postcode. Plan your meal with our [Nando's price guide for Crayford](/) page first.`,
        ],
      },
      {
        h: 'Walking From Crayford Station to the Retail Park',
        p: [
          `Nando's says the restaurant is about seven minutes on foot from Crayford railway station. Southeastern trains serve that station on routes into London and Kent.`,
          `Check National Rail Enquiries for current Southeastern times before you leave for Crayford. A map app can show the walking route along Crayford Road to the park.`,
        ],
      },
      {
        h: 'Bus Routes 96, 428 and 492 on Crayford Road',
        p: [
          `Nando's says routes 96, 428 and 492 all stop right outside the restaurant. That makes the bus a simple choice for reaching Tower Retail Park without a car.`,
          `Check TfL live arrivals for current times on each Crayford route before travelling. Evening services may run less often after the busy dinner period ends.`,
        ],
      },
      {
        h: 'Driving to Tower Retail Park on Crayford Road',
        p: [
          `Drivers can enter DA1 4LD to reach Tower Retail Park on Crayford Road. The park sits in the London Borough of Bexley, near the Kent border.`,
          `Check TfL for any London road charges that could apply when driving to Crayford. Weekend shopping traffic can slow the roads around the retail park.`,
        ],
      },
      {
        h: 'Parking at Tower Retail Park',
        p: [
          `An access guide for a neighbouring store describes a public car park on site. That guide also lists designated Blue Badge bays within the same car park.`,
          `We could not confirm whether the restaurant has its own spaces at the park. Read the signs on arrival for any time limits or charges.`,
        ],
      },
      {
        h: 'Halal Status at the Tower Retail Park Branch',
        p: [
          `The Tower Retail Park restaurant does not appear on the halal list on this site. Nando's keeps a longer official list that may include other south east London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Crayford restaurant. Staff on 01322 554023 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Crayford Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at Tower Retail Park in Crayford. Wednesday to Friday open at 11:30am and close at 10:30pm instead.`,
          `Saturday trades from 11:30am to 10pm, and Sunday closes earlier at 5:30pm. We checked these Crayford Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Tower Retail Park Team',
        p: [
          `Call 01322 554023 to reach staff at 2a Tower Retail Park in Crayford. That number is listed on the official Nando's page for the Crayford Road branch.`,
          `Retail park staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details ready when calling about a Crayford collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Crayford",
        p: [
          `[Bexleyheath](/locations/bexleyheath/) in Market Place is about 1.5 miles away in a straight line. Bluewater Plaza sits roughly 4.0 miles east inside the Bluewater shopping centre.`,
          `Bluewater Winter Garden is about 4.1 miles from Tower Retail Park in a straight line. Thurrock at Lakeside Retail Park lies around 4.8 miles away across the Thames.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which buses stop near the Crayford restaurant?',
        a: `Nando's says routes 96, 428 and 492 all stop right outside the restaurant. Those three routes give Tower Retail Park a handy bus link for diners without cars. Check TfL live arrivals for current times before you travel. Evening services may run less often, so plan your journey home in advance.`,
      },
      {
        q: 'How far is Tower Retail Park from Crayford station?',
        a: `Nando's says the restaurant is about seven minutes on foot from Crayford railway station. Southeastern trains serve the station on routes toward London and Kent. Check National Rail Enquiries for current Crayford train times before you head out. A map app will show the walking route along Crayford Road to the park.`,
      },
      {
        q: 'What time does the Crayford branch close on Sunday?',
        a: `The Crayford branch closes at 5:30pm on Sunday after opening at 11:30am. Saturday runs later, with doors closing at 10pm for evening diners. Wednesday to Friday stay open until 10:30pm, the latest of the week. Check the official Nando's page before bank holidays, when Tower Retail Park hours may change.`,
      },
    ],
  },

  crewe: {
    h1: "Nando's Crewe | Address, Opening Times and Directions",
    title: "Nando's Crewe | Address, Opening Times and Directions",
    keyword: "Nando's Crewe",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/crewe',
      'https://www.openingtimesin.uk/nandos-crewe',
      'https://rateyournandos.com/restaurant/crewe/review',
      'https://discovercrewe.co.uk/?p=3503',
    ],
    intro: `Earle Street sits on the edge of Crewe town centre by Grand Junction. This Nando's Crewe guide covers the address, opening hours and bus stops. It also explains the station walk, parking limits and nearby branches in Stoke. Sunday closes at 4pm, so plan any weekend dinners for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Crewe? Address, Postcode and Map",
        p: [
          `The restaurant sits at 114 to 116 Earle Street, next to Grand Junction Retail Park. Use the postcode CW1 2AQ when planning your route into Crewe.`,
          `One review says the restaurant stands in its own building across the Earle Street roundabout. The street map above shows the roundabout and the retail park beside it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Grand Junction Retail Park, 114 to 116 Earle Street, Crewe'],
            ['Postcode', 'CW1 2AQ'],
            ['Phone', '01270 216610'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Earle Street',
        p: [
          `Earle Street collection orders can be placed through the Nando's app or official website. Select the Grand Junction restaurant to check collection slots available today.`,
          `Delivery apps may reach homes across Crewe, with fees depending on your exact postcode. Compare meals first with our [Nando's menu and price list for Crewe](/) page.`,
        ],
      },
      {
        h: 'Walking From Crewe Station to Grand Junction',
        p: [
          `One visitor review puts the restaurant under a mile on foot from Crewe railway station. Another source describes the retail park as about fifteen minutes from the station.`,
          `Crewe is a major rail junction, so many visitors can arrive by train. Check National Rail Enquiries for current services before travelling to Earle Street.`,
        ],
      },
      {
        h: 'Bus Stops at Earle Street and Grand Junction',
        p: [
          `One directory names Crewe Earle Street, Grand Junction Retail Park, as the nearest bus stop. It lists services 8, 12, 37, 38, 39, 84, 85 and 84X nearby.`,
          `Crewe bus station on Delamere Street is a separate stop in the town centre. Check Traveline for current Cheshire East routes before heading to Earle Street.`,
        ],
      },
      {
        h: 'Driving to Earle Street in Crewe',
        p: [
          `Drivers can enter CW1 2AQ to reach the Earle Street roundabout and the retail park. The restaurant sits on the opposite side of that roundabout, according to one review.`,
          `Busy weekend shopping can slow traffic around Grand Junction at peak times. Allow a few extra minutes if you have a collection slot booked.`,
        ],
      },
      {
        h: 'Parking Near the Grand Junction Restaurant',
        p: [
          `One review counts about ten spaces outside, so extra cars may need the retail park. The same review describes parking as free but with a strict three hour limit.`,
          `Directory listings also describe free parking across Grand Junction Retail Park. Check the signs on arrival, as limits and rules can change over time.`,
        ],
      },
      {
        h: 'Halal Status at the Earle Street Branch',
        p: [
          `The Earle Street restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Cheshire branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Grand Junction restaurant. Staff on 01270 216610 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Crewe Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11am to 10pm at the Earle Street restaurant. Wednesday to Friday start at 11am as well but close at 10:30pm.`,
          `Saturday trades from 11am to 10pm, while Sunday finishes early at 4pm in Crewe. We checked these Grand Junction hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Earle Street Team',
        p: [
          `Call 01270 216610 to reach the team at 114 to 116 Earle Street. That number is listed on the official Nando's page for the Crewe branch.`,
          `Earle Street staff can explain allergens, since recipes and suppliers sometimes change. Keep your order details ready when calling about a Grand Junction collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Crewe",
        p: [
          `[Stoke Etruria Mills](/locations/stoke-etruria-mills/) on Etruria Road is about 11.4 miles away in a straight line. Stoke Potteries Centre sits roughly 11.7 miles from Earle Street.`,
          `Stockton Heath on London Road in Warrington is about 19.7 miles north. Chester on Bridge Street lies around 19.9 miles west of the Crewe restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Crewe Earle Street restaurant?',
        a: `One review describes free parking outside the restaurant with a strict three hour limit. The same review counts only about ten spaces beside the building itself. Extra cars may need to use the wider Grand Junction Retail Park car park. Check signs on arrival, as parking rules can change without notice.`,
      },
      {
        q: 'How far is the Crewe restaurant from the railway station?',
        a: `One visitor review puts the restaurant under a mile on foot from Crewe station. Another source describes the walk to the retail park as about fifteen minutes. Crewe is a major rail junction with services in several directions. Check National Rail Enquiries for train times before you travel to Earle Street.`,
      },
      {
        q: 'What time does the Crewe branch close on Sunday?',
        a: `The Crewe branch closes at 4pm on Sunday after opening at 11am. That makes Sunday better for lunch than an evening meal at Earle Street. Wednesday to Friday stay open latest, with closing time at 10:30pm. Check the official Nando's page before bank holidays, when Grand Junction hours may change.`,
      },
    ],
  },

  'croydon-colonnades': {
    h1: "Nando's Croydon Colonnades | Address, Opening Times and Directions",
    title: "Nando's Croydon Colonnades | Address, Opening Times and Directions",
    keyword: "Nando's Croydon Colonnades",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/croydon-colonades',
      'https://www.openingtimesin.uk/nandos-the-colonnades-croydon',
      'https://www.openingtimesin.uk/costa-coffee-collonades-croydon',
    ],
    intro: `The Colonnades leisure park sits on Purley Way among south Croydon retail parks. This Nando's Croydon Colonnades guide covers the unit address and opening hours. It also explains buses, the walk from Waddon station and nearby branches. Sunday closes at 6pm, so plan later weekend meals for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Croydon Colonnades? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 7 at The Colonnades, Waddon Way, off Purley Way. Use the postcode CR0 4RQ, which Nando's gives on its official branch page.`,
          `One directory lists 619 Purley Way and CR0 4RJ, so trust the official details. The street map above shows Purley Way and the leisure park layout.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 7, The Colonnades, Waddon Way, Purley Way, Croydon'],
            ['Postcode', 'CR0 4RQ'],
            ['Phone', '020 3370 2975'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at The Colonnades',
        p: [
          `Colonnades collection orders run through the Nando's app and official website. Choose the Purley Way restaurant to see collection slots still open today.`,
          `Delivery apps may reach homes around Waddon and south Croydon, with fees set by postcode. Browse our [Nando's dishes and costs for Purley Way](/) before ordering anything.`,
        ],
      },
      {
        h: 'Walking From Waddon Station to The Colonnades',
        p: [
          `Nando's says the restaurant is about a twenty minute walk from Waddon railway station. Another listing puts Purley Oaks station roughly twenty five minutes away on foot.`,
          `We found no tram stop serving The Colonnades directly in our search. Check National Rail Enquiries for Waddon train times before you set off.`,
        ],
      },
      {
        h: 'Bus Routes Serving The Colonnades on Purley Way',
        p: [
          `A cafe listing at the same leisure park names routes 119 and 289 nearby. Another directory adds routes 405, 455 and 663 at nearby Colonnades stops.`,
          `Those details come from third party pages, so check TfL before you travel. TfL live arrivals show current times for stops along Purley Way.`,
        ],
      },
      {
        h: 'Driving to The Colonnades on Purley Way',
        p: [
          `Drivers can enter CR0 4RQ to reach The Colonnades from Purley Way. Purley Way is a busy retail corridor, so weekend traffic can build quickly.`,
          `Check the TfL website for London road charges that might affect your car. Allow extra time if you have a collection slot booked at The Colonnades.`,
        ],
      },
      {
        h: 'Parking Around The Colonnades Leisure Park',
        p: [
          `We found no published parking details for The Colonnades leisure park in our search. Leisure parks on Purley Way usually share a car park between their units.`,
          `Read the signs on arrival for any time limits, charges or penalties. Blue Badge holders should look for marked bays near the Colonnades restaurant entrance.`,
        ],
      },
      {
        h: 'Halal Status at the Purley Way Restaurant',
        p: [
          `The Purley Way restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may include other Croydon branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for The Colonnades restaurant. Staff on 020 3370 2975 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Croydon Colonnades Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm at The Colonnades on Purley Way. Wednesday to Friday keep that start time and close later at 10:30pm.`,
          `Saturday trades from 11:30am to 10pm, and Sunday finishes at 6pm in the evening. We checked these Waddon Way hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for The Colonnades Team',
        p: [
          `Ring 020 3370 2975 to reach staff at Unit 7, The Colonnades. That number appears on the official Nando's page for this Purley Way branch in Croydon.`,
          `Colonnades staff can explain allergens, as recipes and suppliers sometimes change. Keep your order reference handy when calling about a Waddon Way collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near The Colonnades",
        p: [
          `[Croydon Valley Leisure Park](/locations/croydon-valley-leisure-park/) is about 1.5 miles away in a straight line. East Croydon on George Street is also roughly 1.5 miles from Purley Way.`,
          `Sutton High Street is about 3.3 miles west of The Colonnades restaurant. Sutton Oldfields Road lies around 4.1 miles away in the same direction.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is The Colonnades from Waddon station?',
        a: `Nando's says the restaurant is about a twenty minute walk from Waddon railway station. Another listing puts Purley Oaks station roughly twenty five minutes away on foot. We found no tram stop serving The Colonnades directly in our search. Buses along Purley Way may shorten the trip, so check TfL before travelling.`,
      },
      {
        q: 'Which buses stop near the Croydon Colonnades restaurant?',
        a: `Routes 119 and 289 stop at the leisure park, according to a cafe listing. Another directory adds routes 405, 455 and 663 for nearby Colonnades stops. These details come from third party sites rather than from Nando's itself. Check TfL live arrivals for current times before travelling to Purley Way.`,
      },
      {
        q: 'What time does the Croydon Colonnades branch close on Sunday?',
        a: `The Croydon Colonnades branch closes at 6pm on Sunday after an 11:30am start. Saturday at The Colonnades runs later, closing at 10pm for evening diners. Wednesday to Friday stay open until 10:30pm, the latest closing time of the week. Check the official Nando's page before bank holidays, when Purley Way hours may change.`,
      },
    ],
  },

  'croydon-valley-leisure-park': {
    h1: "Nando's Croydon Valley Leisure Park | Address, Opening Times and Directions",
    title: "Nando's Croydon Valley Leisure Park | Address, Opening Times and Directions",
    keyword: "Nando's Croydon Valley Leisure Park",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/croydon-valley-leisure-park',
      'https://valleyretailandleisure.com/?p=36',
      'https://www.rateyournandos.com/restaurant/croydon-valley-leisure-park/review',
    ],
    intro: `Valley Park on Beddington Farm Road combines cinema, shopping and food in west Croydon. This Nando's Croydon Valley Leisure Park guide covers the address and hours. It also explains the tram stop, bus route and free parking rules. Thursday and Friday at Valley Park stay open until 11pm.`,
    sections: [
      {
        h: "Where Is Nando's Croydon Valley Leisure Park? Address, Postcode and Map",
        p: [
          `The restaurant sits at Valley Park Leisure Centre on Beddington Farm Road, Croydon. Use the postcode CR0 4YA to reach the leisure park car park entrance.`,
          `Nando's places the branch about ten minutes on foot from Ampere Way tram stop. The street map above shows Beddington Farm Road and the park around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Valley Park Leisure Centre, Beddington Farm Road, Croydon'],
            ['Postcode', 'CR0 4YA'],
            ['Phone', '020 8688 9545'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Valley Park',
        p: [
          `Valley Park collection orders can be placed through the Nando's app or official website. Select the Beddington Farm Road restaurant to see the collection times open today.`,
          `Delivery apps may reach homes around Croydon and Beddington, with fees set by postcode. See our [Nando's calories and prices for Valley Park](/) page first.`,
        ],
      },
      {
        h: 'Tram Travel to Ampere Way for Valley Park',
        p: [
          `Nando's says the restaurant is about a ten minute walk from Ampere Way tram stop. The park suggests tram route 3 toward New Addington from Wimbledon.`,
          `One older review mentions crossing a large car park on foot from the tram. Check TfL for current tram times before you head to Beddington Farm Road.`,
        ],
      },
      {
        h: 'Bus Route 455 From West Croydon',
        p: [
          `The leisure park suggests route 455 from West Croydon bus station, stop B3. Ride toward Wallington station and get off at Franklin Way, Valley Park.`,
          `Nando's also describes West Croydon station as about ten minutes away by car. Check TfL live arrivals for current route 455 times before you travel there.`,
        ],
      },
      {
        h: 'Driving to Beddington Farm Road',
        p: [
          `Drivers can enter CR0 4YA to reach the Valley Park car park directly. Weekend cinema and shopping trips can make the park busy in the evening.`,
          `Check the TfL website for London road charges that may affect your vehicle. Allow a few extra minutes for parking at peak times on Saturdays.`,
        ],
      },
      {
        h: 'Free Parking With No Maximum Stay at Valley Park',
        p: [
          `The leisure park says it has about 1,123 free parking spaces with no maximum stay. Allocated disabled bays are also provided across the Valley Park car park.`,
          `UK Parking Control manages the car park and can charge £100 for breaking conditions. The park page is undated, so check signs carefully when you arrive.`,
        ],
      },
      {
        h: 'Halal Status at the Valley Park Branch',
        p: [
          `The Valley Park restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Croydon restaurants.`,
          `Check nandos.co.uk/halal to confirm the current position for the Beddington Farm Road site. Staff on 020 8688 9545 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Valley Leisure Park Opening Times by Day',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm, with Wednesday open until 10:30pm. Thursday and Friday stay open latest at Valley Park, closing at 11pm.`,
          `Saturday runs from 11:30am to 10pm, and Sunday closes earlier at 6pm. We checked these Beddington Farm Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Valley Park Team',
        p: [
          `Call 020 8688 9545 to reach staff at the Valley Park Leisure Centre restaurant. That number is listed on the official Nando's page for this Croydon branch.`,
          `Valley Park staff can explain allergens, since recipes and suppliers can change. Keep your order details ready when calling about a Beddington Farm Road collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Valley Park",
        p: [
          `[East Croydon](/locations/east-croydon/) on George Street is about 1.3 miles away in a straight line. Croydon Colonnades on Purley Way sits roughly 1.5 miles from Valley Park.`,
          `Sutton High Street is about 3.1 miles west of Beddington Farm Road. Crystal Palace on Westow Street lies around 3.3 miles away to the north east.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Valley Leisure Park in Croydon?',
        a: `Yes, the leisure park says its 1,123 spaces are free with no maximum stay. Allocated disabled bays are also available across the Valley Park car park. UK Parking Control manages the site and can charge £100 for breaking conditions. Check the signs on arrival, as the park page is undated.`,
      },
      {
        q: 'Which tram stop is closest to Valley Leisure Park?',
        a: `Ampere Way is the tram stop Nando's names, about ten minutes from the restaurant. The park suggests tram route 3 toward New Addington when travelling from Wimbledon. One review mentions crossing a large car park on foot from the stop. Check TfL for current tram times before you travel to Beddington Farm Road.`,
      },
      {
        q: 'Which nights does the Valley Park branch stay open latest?',
        a: `The Valley Park branch stays open until 11pm on Thursday and Friday nights. Wednesday closes at 10:30pm, while Monday, Tuesday and Saturday close at 10pm. Sunday at the leisure park finishes earlier at 6pm after an 11:30am opening time. Check the official Nando's page before bank holidays, when Croydon hours may change.`,
      },
    ],
  },

  'crystal-palace': {
    h1: "Nando's Crystal Palace | Address, Opening Times and Directions",
    title: "Nando's Crystal Palace | Address, Opening Times and Directions",
    keyword: "Nando's Crystal Palace",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/blog/new-opening-crystal-palace',
      'https://bustimes.org.uk/stops/490015491H',
      'https://bustimes.org/stops/490005869A',
    ],
    intro: `Westow Street is the busy heart of the Crystal Palace Triangle in south London. This Nando's Crystal Palace guide covers the address, opening hours and station walks. It also explains bus stops, street parking and the nearest other branches. Sunday stays open until 10pm, matching Monday and Tuesday closing times.`,
    sections: [
      {
        h: "Where Is Nando's Crystal Palace? Address, Postcode and Map",
        p: [
          `The restaurant sits at 62 Westow Street in Crystal Palace, south east London. Use the postcode SE19 3AF when searching for the Westow Street entrance.`,
          `Westow Street is lined with independent shops, cafes and restaurants near the park. The street map above shows the restaurant and the streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '62 Westow Street, Crystal Palace, London'],
            ['Postcode', 'SE19 3AF'],
            ['Phone', '020 8051 0031'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Westow Street',
        p: [
          `Westow Street collection orders can be placed through the Nando's app or official website. Choose the SE19 restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes around Upper Norwood and Penge, with fees set by postcode. Check our [Nando's menu with prices for SE19](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Crystal Palace and Gipsy Hill Stations',
        p: [
          `A Nando's blog post puts Crystal Palace station about eleven minutes from the restaurant. Gipsy Hill station is listed at roughly fifteen minutes away on foot.`,
          `Allow a little extra time if you are walking with children or heavy bags. Check National Rail Enquiries or TfL for current train and Overground times.`,
        ],
      },
      {
        h: 'Bus Stops on Westow Street and Crystal Palace Parade',
        p: [
          `A timetable site lists Westow Street, Stop H, with routes including 249, 417 and 450. Routes 322 and 432 also appear at that stop, plus night buses.`,
          `Nando's says Crystal Palace Parade stops sit seven minutes away for routes 3, 157, 410. Check TfL live arrivals before travelling, as SE19 routes can change.`,
        ],
      },
      {
        h: 'Driving to Westow Street in Crystal Palace',
        p: [
          `Westow Street is a busy shopping street, so driving here can be slow. Many visitors find the train or bus easier for a meal in SE19.`,
          `Drivers heading for Upper Norwood should check TfL for any London road charges. Local council websites explain parking controls on the streets around Westow Street.`,
        ],
      },
      {
        h: 'Parking Near the SE19 Restaurant',
        p: [
          `We found no car park belonging to the Westow Street restaurant itself. Nearby streets follow local council parking rules, with marked bays and time limits.`,
          `Read every sign carefully before leaving your car, as rules vary by street. Blue Badge holders should check the council website for accessible bays nearby.`,
        ],
      },
      {
        h: 'Halal Status at the Westow Street Branch',
        p: [
          `The Westow Street restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list, which may name other branches near Upper Norwood.`,
          `Visit nandos.co.uk/halal to confirm the current position for the SE19 restaurant. Staff on 020 8051 0031 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Crystal Palace Opening Times Through the Week',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm on Westow Street. Wednesday to Friday open at the same time and close later at 10:30pm in SE19.`,
          `Saturday and Sunday both run from 11:30am to 10pm at this Triangle restaurant. We checked these Westow Street hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Westow Street Team',
        p: [
          `Ring 020 8051 0031 to reach staff at 62 Westow Street in Crystal Palace. That number appears on the official Nando's page for this south London branch.`,
          `Westow Street staff can explain allergens, since recipes and suppliers can change. Keep your order reference ready when calling about an SE19 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Crystal Palace",
        p: [
          `[Sydenham](/locations/sydenham/) on Kirkdale is about 1.3 miles away in a straight line. Streatham on Streatham High Road sits roughly 2.3 miles from Westow Street.`,
          `Beckenham on the High Street is about 2.4 miles to the east. East Croydon on George Street lies around 3.0 miles south of the SE19 restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is nearest to the Crystal Palace restaurant?',
        a: `A Nando's blog post puts Crystal Palace station about eleven minutes from the restaurant. Gipsy Hill station is a little further, at roughly fifteen minutes on foot. Both walks include hills, so allow extra time if you need it. Check National Rail Enquiries or TfL for current services before you travel.`,
      },
      {
        q: 'Which buses stop near Westow Street in Crystal Palace?',
        a: `A timetable site lists routes 249, 322, 417, 432 and 450 at Stop H. Nando's also points to Crystal Palace Parade stops for the 3, 157 and 410. Those Parade stops are about seven minutes from the restaurant on foot. Check TfL live arrivals for current times before you set off.`,
      },
      {
        q: 'Is the Crystal Palace branch open late on Sunday?',
        a: `Yes, the Crystal Palace branch stays open until 10pm on Sunday evenings. Westow Street opens at 11:30am on Sunday, as it does on every other day. Wednesday to Friday close half an hour later, at 10:30pm, for midweek meals. Check the official Nando's page before bank holidays, when Westow Street hours may change.`,
      },
    ],
  },

  dalston: {
    h1: "Nando's Dalston | Address, Opening Times and Directions",
    title: "Nando's Dalston | Address, Opening Times and Directions",
    keyword: "Nando's Dalston",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurant/dalston',
      'https://www.openingtimesin.uk/nandos-dalston',
      'https://bustimes.org.uk/stops/490005945M',
    ],
    intro: `Kingsland High Street is a busy shopping street running through Dalston in east London. This Nando's Dalston guide covers the address, opening hours and nearby stations. It also explains buses, parking and the other branches around Hackney. Wednesday to Friday stay open until 11pm for later evening meals.`,
    sections: [
      {
        h: "Where Is Nando's Dalston? Address, Postcode and Map",
        p: [
          `The restaurant sits at 148 Kingsland High Street in Dalston, east London. Use the postcode E8 2NS when searching for the high street entrance.`,
          `The branch sits a few minutes from the Dalston stations, according to one directory listing. The street map above shows Kingsland High Street and both Dalston stations nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '148 Kingsland High Street, Dalston, London'],
            ['Postcode', 'E8 2NS'],
            ['Phone', '020 7923 3555'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Kingsland High Street',
        p: [
          `Kingsland High Street collection orders run through the Nando's app and official website. Select the E8 restaurant to see which collection slots are open today.`,
          `Delivery apps may reach homes around Dalston and Hackney, with fees set by postcode. Plan your meal with our [Nando's price list for Hackney diners](/) page.`,
        ],
      },
      {
        h: 'Walking From Dalston Kingsland Station',
        p: [
          `One listing says the restaurant is a few minutes on foot from Dalston stations. Dalston Kingsland and Dalston Junction both serve the London Overground network.`,
          `Check TfL for current Overground services before you travel into E8. Station postcodes differ slightly, so use a map app for walking directions to E8 2NS.`,
        ],
      },
      {
        h: 'Bus Stops Along Kingsland High Street',
        p: [
          `One directory names nearby stops including Rio Cinema and Dalston Kingsland Station. It lists routes such as 30, 56, 67, 76, 149 and 243 nearby.`,
          `Routes 236 and 488 also appear in that list for stops close to the restaurant. Check TfL live arrivals before travelling, as third party lists can date.`,
        ],
      },
      {
        h: 'Driving to Kingsland High Street in Dalston',
        p: [
          `Kingsland High Street carries many bus routes, so driving can be slow at peak times. Many diners find the Overground or bus easier for an E8 meal.`,
          `Drivers coming into Hackney should check TfL for any London road charges first. Hackney Council explains parking controls on the side streets around Dalston.`,
        ],
      },
      {
        h: 'Parking Near the E8 Restaurant',
        p: [
          `We found no car park belonging to the Kingsland High Street restaurant itself. Nearby streets follow Hackney Council parking rules with marked bays and limits.`,
          `Read every sign before leaving your car in E8, since controlled hours vary. Hackney Council lists Blue Badge parking information for visitors on its website.`,
        ],
      },
      {
        h: 'Halal Status at the Kingsland High Street Branch',
        p: [
          `The Kingsland High Street restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may include other east London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the E8 restaurant. Staff on 020 7923 3555 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Dalston Opening Times Across the Week',
        p: [
          `Monday and Tuesday run from 11:30am to 10pm on Kingsland High Street. Wednesday to Friday open at the same time and stay open late until 11pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm at this E8 restaurant. We checked these Hackney hours in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Kingsland High Street Team',
        p: [
          `Call 020 7923 3555 to reach staff at 148 Kingsland High Street. That number is listed on the official Nando's page for the Dalston branch.`,
          `Kingsland High Street staff can explain allergens, as recipes and suppliers can change. Keep your order details handy when calling about an E8 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Dalston",
        p: [
          `[Stoke Newington](/locations/stoke-newington/) on Church Street is about 0.8 miles away in a straight line. Islington on Upper Street sits roughly 1.5 miles from Kingsland High Street.`,
          `Holloway Road is about 1.6 miles west of the E8 restaurant. Old Street on City Road in Hoxton lies around 1.7 miles away to the south.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is closest to the Dalston restaurant?',
        a: `One listing says the restaurant is a few minutes on foot from Dalston stations. Dalston Kingsland and Dalston Junction both serve the London Overground network. Station postcodes differ slightly from the restaurant, so use a map app for directions. Check TfL for current Overground services before you travel into Dalston.`,
      },
      {
        q: 'Which buses stop near Kingsland High Street in Dalston?',
        a: `One directory lists routes 30, 56, 67, 76, 149, 236, 243 and 488 nearby. Named stops include Rio Cinema and Dalston Kingsland Station on Kingsland High Street. These details come from a third party site rather than from Nando's. Check TfL live arrivals for Kingsland High Street before you set off.`,
      },
      {
        q: 'Which nights does the Dalston branch stay open latest?',
        a: `The Dalston branch stays open until 11pm on Wednesday, Thursday and Friday nights. Monday, Tuesday, Saturday and Sunday close earlier at 10pm each evening. Every day of the week opens at 11:30am on Kingsland High Street in E8. Check the official Nando's page before bank holidays, when Hackney restaurant hours may change.`,
      },
    ],
  },

  darlington: {
    h1: "Nando's Darlington | Address, Opening Times and Directions",
    title: "Nando's Darlington | Address, Opening Times and Directions",
    keyword: "Nando's Darlington",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/darlington',
      'https://www.housinglin.org.uk/_assets/Events/2017-11/Town-Centre-Parking-Map-Nov-2017.pdf',
      'https://bustimes.org/stops/07605263',
      'https://bustimes.org/stops/07605712',
    ],
    intro: `Feethams brings a cinema and restaurants together beside the Darlington Town Hall. This Nando's Darlington guide covers the unit address, opening hours and bus stops. It also explains town centre parking and nearby branches in County Durham. Sunday closes at 3pm, so plan weekend dinners for Saturday evenings.`,
    sections: [
      {
        h: "Where Is Nando's Darlington? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 of the Feethams leisure development in Darlington. Use the postcode DL1 5RD when searching for the Feethams entrance.`,
          `Directories place it near the crossroads of Feethams and Beaumont Street in the town centre. The street map above shows the Town Hall and the surrounding roads.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Feethams, Darlington'],
            ['Postcode', 'DL1 5RD'],
            ['Phone', '01325 463243'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Feethams',
        p: [
          `Feethams collection orders can be placed through the Nando's app or official website. Pick the Darlington restaurant to see which collection slots are open today.`,
          `Delivery apps may cover homes across Darlington, with fees set by your exact postcode. Check our [Nando's prices for County Durham diners](/) page before you order.`,
        ],
      },
      {
        h: 'Walking and Train Travel to Feethams',
        p: [
          `Feethams lies in Darlington town centre, so most shoppers can walk there easily. We could not confirm a walking time from Darlington railway station.`,
          `Check National Rail Enquiries for train times into Darlington before you travel. A map app will then plot the walking route toward the Town Hall and Feethams.`,
        ],
      },
      {
        h: 'Bus Stops on Feethams Near the Town Hall',
        p: [
          `A timetable site lists Darlington Leisure, Stop I, on Feethams near the Town Hall. Darlington Town Hall, Stand M, also serves several local routes close by.`,
          `Coach services use a stop at 16 Feethams, beside the Town Hall. Check Traveline for current Darlington bus times before heading out for an evening meal.`,
        ],
      },
      {
        h: 'Driving Into Darlington for Feethams',
        p: [
          `Drivers can enter DL1 5RD to reach the Feethams area of Darlington town centre. Council car parks nearby are signed from the main town centre roads.`,
          `Weekend evenings at the cinema can make Feethams busier than usual. Allow a few extra minutes when arriving for a planned Feethams collection time.`,
        ],
      },
      {
        h: 'Car Parks Near Feethams in Darlington',
        p: [
          `A 2017 council leaflet lists Feethams Multi Storey on Beaumont Street with about 650 spaces. It also shows a smaller Feethams Complex car park reached by a side road.`,
          `Charges apply to all drivers in council car parks, including Blue Badge holders. Check the Darlington Borough Council website for current tariffs before you travel.`,
        ],
      },
      {
        h: 'Halal Status at the Feethams Restaurant',
        p: [
          `The Feethams restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list, which may name other branches in the north east.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Darlington restaurant. Staff on 01325 463243 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Darlington Opening Times on Each Day',
        p: [
          `Feethams opens 11:30am to 10pm on Monday and Tuesday, then until 10:30pm on Wednesday. Thursday and Friday start earlier at 11am and also close at 10:30pm.`,
          `Saturday runs from 11am to 10pm, but Sunday ends early at 3pm. We checked these Darlington hours in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Feethams Team',
        p: [
          `Call 01325 463243 to reach the restaurant team at Unit 2, Feethams in Darlington. That number is listed on the official Nando's page for this Darlington branch.`,
          `Feethams staff can explain allergens, since recipes and suppliers sometimes change. Have your order reference ready when ringing about a Darlington collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Darlington",
        p: [
          `[Bishop Auckland](/locations/bishop-auckland/) at St Helen Auckland is about 9.6 miles away in a straight line. Teesside Shopping Park in Stockton sits roughly 11.5 miles east of Feethams.`,
          `Middlesbrough Leisure Park on Marton Road is about 13.6 miles from Feethams. Durham at Walkergate lies around 17.7 miles north of the Darlington restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park for the Darlington Feethams restaurant?',
        a: `A 2017 council leaflet lists Feethams Multi Storey on Beaumont Street with about 650 spaces. A smaller Feethams Complex car park is also reached by a side road. Charges apply to all drivers in council car parks, including Blue Badge holders. Check the council website for current Darlington tariffs before you travel.`,
      },
      {
        q: 'Which bus stops are near Feethams in Darlington?',
        a: `A timetable site lists Darlington Leisure, Stop I, on Feethams near the Town Hall. Darlington Town Hall, Stand M, serves several local bus routes nearby. Coaches also stop at 16 Feethams, close to the leisure development and restaurant. Check Traveline for current routes and times before your trip into Darlington.`,
      },
      {
        q: 'What time does the Darlington branch close on Sunday?',
        a: `The Darlington branch closes at 3pm on Sunday after opening at 11:30am. Feethams diners should treat Sunday as a lunch option rather than an evening meal. Thursday and Friday open earliest at 11am, then close at 10:30pm each night. Check the official Nando's page before bank holidays, when Feethams hours may change.`,
      },
    ],
  },

  denton: {
    h1: "Nando's Denton | Address, Opening Times and Directions",
    title: "Nando's Denton | Address, Opening Times and Directions",
    keyword: "Nando's Denton",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/denton',
      'https://www.nandos.ie/restaurants/denton',
    ],
    intro: `Crown Point North Shopping Park serves shoppers on the eastern side of Greater Manchester. This Nando's Denton guide covers the unit address and weekly opening hours. It also gives practical travel, parking and nearby branch details. Saturday closes earlier at 9pm, so check before a late weekend meal.`,
    sections: [
      {
        h: "Where Is Nando's Denton? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 5 at Crown Point North Shopping Park, Worthington Way. Use the postcode M34 3JP to reach the shopping park by car.`,
          `Denton lies in Tameside, east of Manchester city centre and close to Stockport. The street map above shows Worthington Way and the roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 5, Crown Point North Shopping Park, Worthington Way, Denton'],
            ['Postcode', 'M34 3JP'],
            ['Phone', '0161 519 8569'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Crown Point North',
        p: [
          `Crown Point North collection orders run through the Nando's app and official website. Choose the Worthington Way restaurant to see collection slots open today.`,
          `Delivery apps may reach homes around Denton and Tameside, with fees set by postcode. Browse our [Nando's menu with prices for Tameside](/) page before ordering food.`,
        ],
      },
      {
        h: 'Reaching Crown Point North by Train or on Foot',
        p: [
          `We could not confirm a walking time from any railway station to Crown Point North. The official Nando's page gave no station guidance when we searched.`,
          `Check National Rail Enquiries for trains toward Denton, then plan the final walk. A map app can show the safest route to Worthington Way.`,
        ],
      },
      {
        h: 'Bus Travel to Worthington Way in Denton',
        p: [
          `Our search found no published bus stop details for the Crown Point North restaurant. Local services run through Denton town centre and nearby main roads.`,
          `Use the Bee Network or Traveline journey planner with the postcode M34 3JP. Check evening times before a late meal, as Denton frequencies may drop later.`,
        ],
      },
      {
        h: 'Driving to Crown Point North Shopping Park',
        p: [
          `Drivers can enter M34 3JP to reach Crown Point North Shopping Park on Worthington Way. Signs around Denton point toward the shopping park car parks.`,
          `Weekend shopping can make the park busier, especially on Saturday afternoons. Allow a few extra minutes if you have a Crown Point North collection booked.`,
        ],
      },
      {
        h: 'Parking at Crown Point North in Denton',
        p: [
          `We found no published parking rules for Crown Point North Shopping Park in our search. Shopping parks often set time limits, so read the signs on arrival.`,
          `Blue Badge holders should look for marked bays near the Worthington Way restaurant. Keep your ticket or note your arrival time if limits apply.`,
        ],
      },
      {
        h: 'Halal Status at the Worthington Way Branch',
        p: [
          `The Worthington Way restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may cover other Greater Manchester branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Denton restaurant. Staff on 0161 519 8569 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Denton Opening Times Through the Week',
        p: [
          `Monday and Tuesday run from 11am to 10pm at Crown Point North. Wednesday to Friday open at 11am too, then close later at 10:30pm.`,
          `Saturday runs from 11:30am to 9pm, while Sunday opens from 11am to 10pm. We checked these Worthington Way hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Crown Point North Team',
        p: [
          `Ring 0161 519 8569 to reach staff at Unit 5, Crown Point North Shopping Park. That number is listed on the official Nando's page for this Denton branch.`,
          `Crown Point staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details handy when calling about a Tameside collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Denton",
        p: [
          `[Ashton Moss](/locations/ashton-moss/) at Ashton Leisure Park is about 2.2 miles away in a straight line. Stockport at the Peel Centre sits roughly 3.2 miles from Crown Point North.`,
          `Manchester Fallowfield on Wilmslow Road is about 4.3 miles to the west. Manchester Oxford Road at The Quad lies around 5.1 miles from Worthington Way.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'What time does the Denton branch close on Saturday?',
        a: `The Denton branch closes at 9pm on Saturday, earlier than most other days. Saturday opening starts at 11:30am, half an hour later than weekdays. Sunday then runs longer, from 11am until 10pm in the evening. Check the official Nando's page before bank holidays, as Crown Point North hours may change.`,
      },
      {
        q: 'Is there parking at Crown Point North Shopping Park?',
        a: `Crown Point North Shopping Park has car parking, but we found no published rules. Shopping parks often set time limits, so read the signs carefully on arrival. Blue Badge holders should look for marked bays close to the restaurant. Contact the restaurant on 0161 519 8569 if you need more help.`,
      },
      {
        q: 'Which other branches are close to Denton?',
        a: `Ashton Moss at Ashton Leisure Park is the closest, about 2.2 miles away. Stockport at the Peel Centre sits roughly 3.2 miles from Crown Point North. Manchester Fallowfield and Manchester Oxford Road sit about 4.3 and 5.1 miles west. All distances on this page are measured in a straight line.`,
      },
    ],
  },

  'derby-derbion': {
    h1: "Nando's Derby Derbion | Address, Opening Times and Directions",
    title: "Nando's Derby Derbion | Address, Opening Times and Directions",
    keyword: "Nando's Derby Derbion",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/derby-derbion',
      'https://www.derbion.com/parking/',
      'https://www.visitderby.co.uk/listings/nandos-derbion',
      'https://derby.gov.uk/transport-and-streets/public-transport/information-and-advice',
    ],
    intro: `Derbion is the main shopping centre in Derby, close to the bus station. This Nando's Derby Derbion guide covers the unit address, opening hours and parking. It also explains bus links, car park heights and nearby Derby branches. Sunday closes at 4pm, so plan later weekend meals for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Derby Derbion? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit SU322 at Derbion on London Road, Derby. One listing places it on Level 3 of the shopping centre near the leisure area.`,
          `Use the postcode DE1 2NQ when searching for the centre on a map. The street map above shows Derbion and the city centre roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit SU322, Derbion, London Road, Derby'],
            ['Postcode', 'DE1 2NQ'],
            ['Phone', '01332 203263'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Derbion',
        p: [
          `Derbion collection orders can be placed through the Nando's app or official website. Select the shopping centre restaurant to see collection slots available today.`,
          `Delivery apps may cover homes across Derby, with fees depending on your exact postcode. Look over our [Nando's food and calorie guide for Derby](/) before ordering.`,
        ],
      },
      {
        h: 'Walking From Derby Bus Station to Derbion',
        p: [
          `Derbion says the centre is about a three minute walk from Derby bus station. The bus station sits on Morledge, with the postcode DE1 2AY.`,
          `Rail visitors can check National Rail Enquiries for trains into Derby station. A map app will show the walking route from the station to Derbion.`,
        ],
      },
      {
        h: 'Bus Services From Morledge Bus Station',
        p: [
          `Derby bus station on Morledge is the main bus hub named by the city council. From there, Derbion is only a short three minute walk away on foot.`,
          `Check Traveline or the Derby City Council transport pages for current routes. Evening services may run less often after the dinner period ends in Derby.`,
        ],
      },
      {
        h: 'Driving to Derbion and Its Car Parks',
        p: [
          `The Basement Car Park is reached from the A601, using DE1 2JF or DE1 2NS. Derbion also has a drop off zone allowing twenty free minutes.`,
          `City centre traffic can build at peak times, especially on Saturday afternoons. Allow extra minutes if you have a collection slot booked at Derbion.`,
        ],
      },
      {
        h: 'Parking and Height Limits at Derbion',
        p: [
          `Derbion says its Basement Car Park has a 6ft height limit, about 1.83 metres. The Centre Car Park allows taller vehicles, up to 6ft 8in or 2.03 metres.`,
          `We did not find current parking tariffs in our search for this branch. Check the Derbion website for charges before you drive into Derby.`,
        ],
      },
      {
        h: 'Halal Status at the Derbion Restaurant',
        p: [
          `The Derbion restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other East Midlands branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the shopping centre restaurant. Staff on 01332 203263 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Derby Derbion Opening Times by Day',
        p: [
          `Derbion opens 11:30am to 10pm on Monday and Tuesday, and Wednesday runs until 10:30pm. Thursday and Friday start at 11am and close at 10:30pm too.`,
          `Saturday trades from 11am to 10pm, and Sunday closes at 4pm after an 11:30am start. We checked these Derbion hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Derbion Team',
        p: [
          `Call 01332 203263 to reach staff at Unit SU322 inside Derbion. That number is listed on the official Nando's page for this Derby shopping centre branch.`,
          `Derbion staff can explain allergens, since recipes and suppliers can change. Keep your order reference ready when calling about a Derby city centre collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Derbion",
        p: [
          `[Derby Market Place](/locations/derby-market-place/) is about 0.3 miles away in a straight line. Derby Meteor at Meteor Retail Park sits roughly 1.5 miles from Derbion.`,
          `Nottingham Giltbrook on Ikea Way is about 9.8 miles to the east. Burton Upon Trent on Guild Street lies around 10.3 miles from the Derbion restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Derbion from Derby bus station?',
        a: `Derbion says the shopping centre is about a three minute walk from Derby bus station. The bus station sits on Morledge, with the postcode DE1 2AY. Derby City Council names that bus station as the main hub for central Derby routes. Check Traveline for current services before you travel to the restaurant.`,
      },
      {
        q: 'What are the car park height limits at Derbion?',
        a: `Derbion lists a 6ft height limit, about 1.83 metres, for its Basement Car Park. The Centre Car Park allows taller vehicles, up to 6ft 8in or 2.03 metres. A drop off zone also offers twenty free minutes before charges begin. Check the Derbion website for current tariffs before driving into Derby.`,
      },
      {
        q: 'What time does the Derbion branch close on Sunday?',
        a: `The Derbion branch closes at 4pm on Sunday after opening at 11:30am. That makes Sunday a lunchtime option rather than an evening meal at the centre. Derbion diners get the earliest start on Thursday and Friday, when doors open at 11am. Check the official Nando's page before bank holidays, when Derbion hours may change.`,
      },
    ],
  },

  'derby-market-place': {
    h1: "Nando's Derby Market Place | Address, Opening Times and Directions",
    title: "Nando's Derby Market Place | Address, Opening Times and Directions",
    keyword: "Nando's Derby Market Place",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/derby-market-place',
      'https://www.openingtimesin.uk/nandos-derby-market-place',
      'https://derby.gov.uk/transport-and-streets/public-transport/information-and-advice',
      'https://www.visitderby.co.uk/visitor-information/travel-information/coach-parking',
    ],
    intro: `Market Place sits at the historic centre of Derby, a short walk from Derbion. This Nando's Derby Market Place guide covers the address, opening hours and parking. It also explains the station walk, bus links and nearby branches. Saturday opens at noon, and Sunday closes early at 4pm.`,
    sections: [
      {
        h: "Where Is Nando's Derby Market Place? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at 15 to 16 Market Place in central Derby. Use the postcode DE1 3AH when searching for the Market Place entrance.`,
          `One listing places it near the Full Street bus stop in central Derby. The street map above shows Market Place and the surrounding streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, 15 to 16 Market Place, Derby'],
            ['Postcode', 'DE1 3AH'],
            ['Phone', '01332 371459'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Market Place',
        p: [
          `Market Place collection orders run through the Nando's app and official website. Choose the central Derby restaurant to see collection slots still open today.`,
          `Delivery apps may reach homes around Derby city centre, with fees set by postcode. Plan your meal with our [Nando's menu costs for central Derby](/) page.`,
        ],
      },
      {
        h: 'Walking From Derby Station to Market Place',
        p: [
          `Nando's says the Market Place restaurant is about fifteen minutes on foot from the station. That walk crosses the city centre toward the old market square.`,
          `Check National Rail Enquiries for current trains into Derby before you set off. A map app will show the most direct route to Market Place.`,
        ],
      },
      {
        h: 'Bus Stops Near Market Place and Full Street',
        p: [
          `One directory puts the restaurant close to the Full Street bus stop nearby. Derby bus station on Morledge also lies within walking distance of the square.`,
          `Check Traveline or council transport pages for routes serving Full Street. Evening timetables may differ from daytime services, so plan your Derby return trip.`,
        ],
      },
      {
        h: 'Driving Into Derby for Market Place',
        p: [
          `Market Place sits in the middle of Derby, so drivers should park nearby and walk. Several council car parks surround the city centre within a few minutes.`,
          `Visit Derby highlights the Bold Lane car park, DE1 3NT, as a low cost option. Check current Bold Lane charges before you leave your car there.`,
        ],
      },
      {
        h: 'Parking Near the Market Place Restaurant',
        p: [
          `Derby City Council mentions Riverside car park and roadside spaces on Full Street nearby. Both sit a few minutes on foot from the bus station and Market Place.`,
          `One parking site says street spaces are easier to find before 8am or after 6pm. Read every sign carefully, as Derby rules vary by street.`,
        ],
      },
      {
        h: 'Halal Status at the Market Place Branch',
        p: [
          `The Market Place restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list, which may name other branches across Derbyshire.`,
          `Check nandos.co.uk/halal to confirm the current position for this central Derby site. Staff on 01332 371459 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Derby Market Place Opening Times by Day',
        p: [
          `Market Place opens 11:30am to 10pm on Monday and Tuesday in central Derby. From Wednesday to Friday the square restaurant closes later, at 10:30pm.`,
          `Saturday opens at noon and closes at 10pm, and Sunday runs 11:30am to 4pm. These Market Place hours were checked in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Market Place Team',
        p: [
          `Ring 01332 371459 to reach staff at 15 to 16 Market Place in Derby. The official Nando's page for the Market Place branch lists that same number.`,
          `Market Place staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details ready when calling about a central Derby collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Derby Market Place",
        p: [
          `[Derby Derbion](/locations/derby-derbion/) inside the shopping centre is about 0.3 miles away in a straight line. Derby Meteor at Meteor Retail Park sits roughly 1.3 miles from Market Place.`,
          `Nottingham Giltbrook is about 9.8 miles east of the city centre. Burton Upon Trent at Middleway Retail Park lies around 10.4 miles to the south west.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Derby Market Place from the railway station?',
        a: `Nando's says the Market Place restaurant is about fifteen minutes on foot from the station. The walk crosses the city centre toward the old market square. Buses from the station area also reach the centre if you prefer not to walk. Check National Rail Enquiries for Derby train times before you leave.`,
      },
      {
        q: 'Where can I park for the Market Place branch in Derby?',
        a: `Derby City Council mentions Riverside car park and roadside spaces on Full Street nearby. Visit Derby also highlights the Bold Lane car park at postcode DE1 3NT. On street spaces are easier to find before 8am or after 6pm, says one site. Check current charges before leaving your car in central Derby.`,
      },
      {
        q: 'What time does the Market Place branch open on Saturday?',
        a: `The Market Place branch opens at noon on Saturday, later than any other day. It then stays open until 10pm for Saturday evening diners in Derby. Sunday opens earlier at 11:30am but closes at 4pm in the afternoon. Check the official Nando's page before bank holidays, when Market Place hours may change.`,
      },
    ],
  },

  'derby-meteor': {
    h1: "Nando's Derby Meteor | Address, Opening Times and Directions",
    title: "Nando's Derby Meteor | Address, Opening Times and Directions",
    keyword: "Nando's Derby Meteor",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/derby-meteor',
      'https://www.openingtimesin.uk/nandos-derby-meteor',
      'https://www.derby.gov.uk/transport-and-streets/parking-in-derby/park-and-ride/',
    ],
    intro: `The Meteor Centre sits beside the A38 on the north east side of Derby. This Nando's Derby Meteor guide covers the unit address, opening hours and parking limits. It also explains driving routes, buses and nearby Derby branches. Sunday closes at 4pm, so plan weekend evening meals for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Derby Meteor? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 5 at Meteor Retail Park, also called the Meteor Centre. Use the postcode DE21 4SY when planning your route by car.`,
          `One listing names Palm Court Island, where the A38 meets Abbey Hill, as the landmark. The street map above shows the retail park and its approach roads.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 5, Meteor Retail Park, Derby'],
            ['Postcode', 'DE21 4SY'],
            ['Phone', '01332 922405'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Meteor Retail Park',
        p: [
          `Meteor Retail Park collection orders can be placed through the Nando's app or website. Pick the Meteor Centre restaurant to see collection times open today.`,
          `Delivery apps may cover homes across north east Derby, with fees set by postcode. Compare dishes first using our [Nando's price list for Meteor shoppers](/) page.`,
        ],
      },
      {
        h: 'Reaching the Meteor Centre Without a Car',
        p: [
          `We could not confirm a walking time from Derby station to the Meteor Centre. The retail park sits beside the A38, away from the city centre streets.`,
          `Rail visitors can check National Rail Enquiries, then plan an onward bus or taxi. The Derby Market Place and Derbion branches suit car free visits better.`,
        ],
      },
      {
        h: 'Buses Toward the Meteor Centre',
        p: [
          `A directory places the restaurant near a stop called Cinema, without listing routes. Derby City Council says the Meteor Centre Park and Ride no longer runs.`,
          `Check Traveline or the Derby Connected travel site for current routes. Later buses toward the A38 may run less often, so plan your return early.`,
        ],
      },
      {
        h: 'Driving to Meteor Retail Park From the A38',
        p: [
          `Drivers can enter DE21 4SY to reach the Meteor Centre near the A38. The nearest junction is the Palm Court Island roundabout with Abbey Hill.`,
          `The A38 can be busy at weekday rush hours and on Saturday afternoons. Allow extra time if you have a collection slot booked at the Meteor Centre.`,
        ],
      },
      {
        h: 'Three Hour Free Parking at the Meteor Centre',
        p: [
          `Derby City Council says parking is free for Meteor customers, with a three hour limit. That window usually covers a meal and some shopping at the park.`,
          `Watch the clock on longer visits, as overstaying may lead to a charge. Read the car park signs on arrival for any updated Meteor Centre rules.`,
        ],
      },
      {
        h: 'Halal Status at the Meteor Centre Restaurant',
        p: [
          `The Meteor Centre restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may cover other Derby restaurants.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Meteor Retail Park site. Staff on 01332 922405 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Derby Meteor Opening Times Through the Week',
        p: [
          `The Meteor Centre restaurant opens 11:30am to 10pm on Monday and Tuesday. Wednesday to Friday start at 11:30am and stay open until 10:30pm.`,
          `Saturday trades from 11:30am to 10pm, and Sunday closes at 4pm in the afternoon. We checked these Meteor hours in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Meteor Centre Team',
        p: [
          `Call 01332 922405 to reach staff at Unit 5, Meteor Retail Park. That number is listed on the official Nando's page for the Derby Meteor branch.`,
          `Meteor Centre staff can explain allergens, since recipes and suppliers sometimes change. Keep your order reference handy when calling about an A38 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near the Meteor Centre",
        p: [
          `[Derby Market Place](/locations/derby-market-place/) is about 1.3 miles away in a straight line. Derby Derbion inside the shopping centre sits roughly 1.5 miles from the Meteor Centre.`,
          `Nottingham Giltbrook on Ikea Way is about 8.7 miles to the east. Burton Upon Trent at Middleway Retail Park lies around 11.7 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Meteor Centre in Derby?',
        a: `Yes, Derby City Council says parking is free for Meteor Centre customers. A three hour limit applies, which suits a meal with some shopping afterwards. Overstaying may lead to a charge, so keep track of your arrival time. Check the car park signs on arrival for any updated rules at the retail park.`,
      },
      {
        q: 'Does the Meteor Centre Park and Ride still run?',
        a: `No, Derby City Council says the Meteor Centre Park and Ride has stopped running. Visitors without a car should check Traveline for current Derby bus routes. One directory mentions a nearby stop called Cinema, without listing the routes. The Market Place and Derbion branches in the city centre suit bus users better.`,
      },
      {
        q: 'What time does the Derby Meteor branch close on Sunday?',
        a: `The Derby Meteor branch closes at 4pm on Sunday after opening at 11:30am. Saturday runs much later, with doors closing at 10pm for evening diners. Wednesday to Friday stay open until 10:30pm, the latest closing time each week. Check the official Nando's page before bank holidays, when Meteor Centre hours may change.`,
      },
    ],
  },

  derry: {
    h1: "Nando's Derry | Address, Opening Times and Directions",
    title: "Nando's Derry | Address, Opening Times and Directions",
    keyword: "Nando's Derry",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/derry',
      'https://www.richmondcentre.co.uk/getting-here',
      'https://www.visitderry.com/things-to-do/richmond-shopping-centre-p673931',
    ],
    intro: `The Richmond Centre sits on Shipquay Street in the heart of Londonderry city centre. This Nando's Derry guide covers the unit address, opening hours and bus links. It also explains parking, coach drop offs and other Northern Ireland branches. Shipquay Street opens at 11:30am daily, with Sunday trading until 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Derry? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 4 on Level 1 of the Richmond Shopping Centre. Use the postcode BT48 6PE when searching for Shipquay Street on a map.`,
          `Guildhall Square lies a few minutes on foot from the shopping centre entrance. The street map above shows the Richmond Centre and the streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 4, Level 1, The Richmond Shopping Centre, Shipquay Street, Londonderry'],
            ['Postcode', 'BT48 6PE'],
            ['Phone', '028 7137 2909'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From the Richmond Centre',
        p: [
          `Richmond Centre collection orders can be placed through the Nando's app or official website. Choose the Shipquay Street restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes across Londonderry, with fees depending on your exact postcode. Look at our [Nando's dish prices for Londonderry](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking to the Richmond Centre From Guildhall Square',
        p: [
          `The Richmond Centre says Donegal coach services drop off at Guildhall Square nearby. From that square, the shopping centre is about a four minute walk.`,
          `Rail visitors can check Translink for Northern Ireland Railways times into the city. A map app will then show the walking route to Shipquay Street.`,
        ],
      },
      {
        h: 'Foyle Street Bus Station and the Richmond Centre',
        p: [
          `The Richmond Centre says the city bus station on Foyle Street is five minutes away. That short walk makes Translink bus services a practical option for diners.`,
          `Check Translink journey planner for current routes and times before you travel. Evening and Sunday buses can run less often than weekday daytime services.`,
        ],
      },
      {
        h: 'Driving Into Londonderry for Shipquay Street',
        p: [
          `The Richmond Centre sits inside the city centre, so driving to the door is impractical. Park in a public car park and walk the final stretch to Shipquay Street.`,
          `City centre traffic can build at busy shopping times, especially on Saturdays. Allow extra minutes if you have a Richmond Centre collection slot booked.`,
        ],
      },
      {
        h: 'Parking Near the Richmond Shopping Centre',
        p: [
          `We found no dedicated parking details for the Richmond Centre restaurant in our search. One encyclopedia entry says the centre was built without a multi level car park.`,
          `Use council or private car parks around the city centre instead. Check the Richmond Centre website for its current parking advice before you drive in.`,
        ],
      },
      {
        h: 'Halal Status at the Shipquay Street Restaurant',
        p: [
          `The Shipquay Street restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list, which may name other branches in Northern Ireland.`,
          `Check nandos.co.uk/halal to confirm the current position for the Richmond Centre site. Staff on 028 7137 2909 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Derry Opening Times Across the Week',
        p: [
          `The Richmond Centre restaurant opens from 11:30am to 10pm on Monday and Tuesday. It then stays open half an hour longer, until 10:30pm, from Wednesday to Friday.`,
          `Saturday and Sunday both run from 11:30am until 10pm on Shipquay Street. We checked these Londonderry hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Richmond Centre Team',
        p: [
          `Ring 028 7137 2909 to reach staff at Unit 4 in the Richmond Shopping Centre. That number is listed on the official Nando's page for the Derry branch.`,
          `Shipquay Street staff can explain allergens, since recipes and suppliers sometimes change. Keep your order reference ready when calling about a Londonderry collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Derry",
        p: [
          `[Coleraine](/locations/coleraine/) at Riverside Retail Park is about 27.0 miles away in a straight line. Antrim Junction sits roughly 47.0 miles south east of the Richmond Centre.`,
          `Rushmere Centre in Craigavon is about 52.9 miles away from Shipquay Street. Belfast Abbey Centre lies around 60.6 miles east of the Londonderry restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is the Richmond Centre from Derry bus station?',
        a: `The Richmond Centre says the bus station on Foyle Street is about five minutes away. Donegal coach services drop off at Guildhall Square, around four minutes from the centre. Both walks are short, making buses a practical way to reach the restaurant. Check Translink for current routes and times before you travel.`,
      },
      {
        q: 'Is there parking at the Richmond Centre in Londonderry?',
        a: `We found no dedicated parking details for the Richmond Centre restaurant itself. One encyclopedia entry says the centre was built without a multi level car park. Drivers usually use other city centre car parks and walk to Shipquay Street. Check the Richmond Centre website for current parking advice before you drive.`,
      },
      {
        q: 'Is the Derry branch open late on Sunday?',
        a: `Yes, the Derry branch stays open until 10pm on Sunday evenings. Sunday trading starts at 11:30am, the same opening time as every other day. Wednesday to Friday stay open a little later, closing at 10:30pm each night. Check the official Nando's page before bank holidays, when Richmond Centre hours may change.`,
      },
    ],
  },

  didcot: {
    h1: "Nando's Didcot | Address, Opening Times and Directions",
    title: "Nando's Didcot | Address, Opening Times and Directions",
    keyword: "Nando's Didcot",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/didcot',
      'https://orchardcentre.co.uk/information/parking',
      'https://rateyournandos.com/restaurant/didcot/review',
      'https://www.parksy.com/landmarks/gb/eng/didcot/orchard-centre',
    ],
    intro: `The Orchard Centre is the main shopping area in Didcot town centre, Oxfordshire. This Nando's Didcot guide covers the unit address, opening hours and parking rules. It also explains the walk from Didcot Parkway and nearby Oxford branches. Monday, Tuesday and weekends close at 9pm, so check before late meals.`,
    sections: [
      {
        h: "Where Is Nando's Didcot? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit R101 of the Orchard Centre at 36 Orchard Street, Didcot. Use the postcode OX11 7LG to find the shopping centre and its car park.`,
          `The unit opened as part of the expanded Orchard Centre in Didcot. The street map above shows Orchard Street and the routes toward the station.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit R101, Orchard Centre, 36 Orchard Street, Didcot'],
            ['Postcode', 'OX11 7LG'],
            ['Phone', '01235 519154'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at the Orchard Centre',
        p: [
          `Orchard Centre collection orders can be placed through the Nando's app or official website. Select the Didcot restaurant to see which collection times are available today.`,
          `Delivery apps may reach homes around Didcot, with fees depending on your exact postcode. Check our [Nando's menu prices for south Oxfordshire](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Didcot Parkway to the Orchard Centre',
        p: [
          `Nando's says the restaurant is a short walk from Didcot Parkway railway station. One listing puts the station about 0.4 miles away, roughly nine minutes on foot.`,
          `That short distance makes rail a practical choice for many Didcot visitors. Check National Rail Enquiries for current services before travelling to Orchard Street.`,
        ],
      },
      {
        h: 'Bus Travel to Didcot Town Centre',
        p: [
          `We found no bus stop details on the official Nando's page for the Orchard Centre. Local buses serve Didcot town centre and the area around Didcot Parkway.`,
          `Use Traveline or the Oxfordshire bus pages to plan a route to OX11 7LG. Check evening times before booking a meal, as frequencies may drop.`,
        ],
      },
      {
        h: 'Driving to the Orchard Centre in Didcot',
        p: [
          `Drivers can enter OX11 7LG to reach the Orchard Centre car park in Didcot. The car park uses automatic number plate recognition to record each visit.`,
          `Saturday shopping can make the town centre busier than weekday evenings. Allow a few extra minutes if you have an Orchard Centre collection booked.`,
        ],
      },
      {
        h: 'Parking Charges at the Orchard Centre',
        p: [
          `The Orchard Centre lists 875 parking spaces, including disabled and parent and child bays. Group Nexus now manages the car park, using number plate cameras.`,
          `One parking site says the first two hours are free, with charges after that. Tariffs vary between sources, so check the centre website before you park.`,
        ],
      },
      {
        h: 'Halal Status at the Orchard Centre Branch',
        p: [
          `The Orchard Centre restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may include other Oxfordshire branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Didcot restaurant. Staff on 01235 519154 can also answer any questions before your Didcot visit.`,
        ],
      },
      {
        h: 'Didcot Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11am to 9pm at the Orchard Centre restaurant. Wednesday to Friday open at 11am and stay open later, until 10:30pm.`,
          `Saturday and Sunday both run from 11am to 9pm in Didcot town centre. We checked these Orchard Street hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Orchard Centre Team',
        p: [
          `Call 01235 519154 to reach the restaurant staff at Unit R101 in the Orchard Centre. That number appears on the official Nando's page for this Oxfordshire branch.`,
          `Orchard Centre staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details ready when calling about a Didcot collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Didcot",
        p: [
          `[Oxford Cowley Road](/locations/oxford-cowley-road/) is about 9.8 miles away in a straight line. Oxford Westgate on Castle Street sits roughly 9.9 miles north of the Orchard Centre.`,
          `Oxford George Street is about 10.2 miles from Didcot town centre. Newbury at Kennet Shopping lies around 14.8 miles south of the Didcot restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Orchard Centre in Didcot?',
        a: `One parking site says the first two hours at the Orchard Centre are free. Charges then apply, and a diner review describes a four hour maximum stay. The centre lists 875 spaces, with number plate cameras recording each visit. Check the Orchard Centre website for current tariffs before you park.`,
      },
      {
        q: 'How far is the Didcot restaurant from Didcot Parkway?',
        a: `Nando's says the Orchard Centre restaurant is a short walk from Didcot Parkway. One listing puts the station about 0.4 miles away, around nine minutes on foot. That makes rail a simple choice for visitors arriving at the Orchard Centre. Check National Rail Enquiries for current services before you travel.`,
      },
      {
        q: 'What time does the Didcot branch close on Saturday?',
        a: `The Didcot branch closes at 9pm on Saturday after opening at 11am. Sunday, Monday and Tuesday follow the same early 9pm closing time at the Orchard Centre. Wednesday to Friday stay open later, with doors closing at 10:30pm instead. Check the official Nando's page before bank holidays, when Orchard Centre hours may change.`,
      },
    ],
  },

  doncaster: {
    h1: "Nando's Doncaster | Address, Opening Times and Directions",
    title: "Nando's Doncaster | Address, Opening Times and Directions",
    keyword: "Nando's Doncaster",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/doncaster',
      'https://www.openingtimesin.uk/nandos-doncaster',
      'https://www.accessable.co.uk/doncaster-metropolitan-borough-council/access-guides/burger-king',
    ],
    intro: `Herten Triangle sits about a mile south east of Doncaster town centre. This Nando's Doncaster guide covers the unit address, opening hours and free parking. It also explains local buses, the drive from the station and nearby branches. Doors open at 11am every day, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Doncaster? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 07 at Herton Triangle on Herten Way, Doncaster. Use the postcode DN4 7NW to reach the triangle and its car park.`,
          `One listing puts the site about 1.16 miles south east of the town centre. The street map above shows Herten Way and the roads around the triangle.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 07, Herton Triangle, Herten Way, Doncaster'],
            ['Postcode', 'DN4 7NW'],
            ['Phone', '01302 534275'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Herten Way',
        p: [
          `Herten Way collection orders run through the Nando's app and official website. Pick the Herton Triangle restaurant to see the collection slots open today.`,
          `Delivery apps may cover homes across south Doncaster, with fees set by your postcode. Browse our [Nando's calorie and price guide for DN4](/) before ordering anything.`,
        ],
      },
      {
        h: 'Reaching Herten Way From Doncaster Station',
        p: [
          `Nando's says the restaurant is about a twelve minute drive from Doncaster railway station. Walking would take much longer, so a bus or taxi suits most rail visitors.`,
          `Check National Rail Enquiries for current trains into Doncaster before you travel. Then plan an onward bus or taxi toward Herten Way.`,
        ],
      },
      {
        h: 'Herten Way Bus Stop Near the Restaurant',
        p: [
          `One listing places the restaurant close to the Herten Way bus stop in DN4. An access guide for a neighbouring unit notes a stop within 150 metres.`,
          `We could not confirm which routes use that stop from official sources. Check Travel South Yorkshire for current Doncaster bus routes and times.`,
        ],
      },
      {
        h: 'Driving to Herton Triangle in Doncaster',
        p: [
          `Drivers can enter DN4 7NW to reach Herton Triangle on Herten Way. The site sits on the south eastern side of Doncaster, away from central streets.`,
          `Rush hour traffic can slow the main roads around the triangle on weekdays. Allow a few extra minutes if you have a Herten Way collection booked.`,
        ],
      },
      {
        h: 'Free Parking at Herten Way Car Park',
        p: [
          `Nando's says customers can use the free Herten Way car park beside the restaurant. Spaces are shared with the other food outlets at Herton Triangle.`,
          `Check the signs on arrival for any time limits that apply to visitors. Blue Badge holders should look for marked bays near the Doncaster restaurant door.`,
        ],
      },
      {
        h: 'Halal Status at the Herton Triangle Branch',
        p: [
          `The Herton Triangle restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list, which may name other South Yorkshire branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Herten Way restaurant. Staff on 01302 534275 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Doncaster Opening Times Through the Week',
        p: [
          `Herton Triangle opens 11am to 10pm on Monday and Tuesday each week. Wednesday to Friday keep the 11am start but close later, at 10:30pm.`,
          `Saturday and Sunday both run from 11am until 10pm at Herten Way. We checked these DN4 hours in November 2026, so confirm any holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Herten Way Team',
        p: [
          `Ring 01302 534275 to reach the restaurant staff at Unit 07, Herton Triangle. That number is listed on the official Nando's page for this Doncaster branch.`,
          `Herten Way staff can explain allergens, since recipes and suppliers sometimes change. Keep your order details handy when calling about a DN4 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Herten Way",
        p: [
          `[Doncaster York Road](/locations/doncaster-york-road/) is about 2.4 miles away in a straight line. It sits at Danum Retail Park, while Rotherham Parkgate lies roughly 11.0 miles south west.`,
          `Sheffield Meadowhall is about 14.4 miles from the Herton Triangle restaurant. Sheffield Valley Centertainment on Broughton Lane lies around 14.9 miles from Herten Way.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Herten Way restaurant in Doncaster?',
        a: `Yes, Nando's says customers can use the free Herten Way car park beside the restaurant. Spaces are shared with the other food outlets at Herton Triangle. Check the signs on arrival for any time limits that might apply. Blue Badge holders should look for marked bays close to the restaurant entrance.`,
      },
      {
        q: 'How far is Herten Way from Doncaster railway station?',
        a: `Nando's describes the trip from Doncaster station as about a twelve minute drive. Walking would take much longer, so most rail visitors choose a bus or taxi. One listing places the restaurant close to the Herten Way bus stop nearby. Check Travel South Yorkshire for current routes and times before you travel.`,
      },
      {
        q: 'Which other Doncaster branch is nearby?',
        a: `Doncaster York Road at Danum Retail Park is the closest alternative, 2.4 miles away. That branch sits on Newcomen Road, close to York Road and a bus stop. Rotherham Parkgate is the next nearest Nando's, roughly 11.0 miles from Herten Way. Each distance here is measured in a straight line, not by road.`,
      },
    ],
  },

  'doncaster-york-road': {
    h1: "Nando's Doncaster York Road | Address, Opening Times and Directions",
    title: "Nando's Doncaster York Road | Address, Opening Times and Directions",
    keyword: "Nando's Doncaster York Road",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/doncaster-york-road',
      'https://nandos.co.uk/explore/blog/new-opening-doncaster-york-road',
      'https://www.accessable.co.uk/doncaster-metropolitan-borough-council/doncaster-metropolitan-borough-council/access-guides/nando-s-doncaster',
      'https://www.rateyournandos.com/restaurant/doncaster-york-road',
    ],
    intro: `Danum Retail Park on Newcomen Road serves the north side of Doncaster near York Road. This Nando's Doncaster York Road guide covers the address, hours and free parking. It also covers the bus stop outside and the short station drive. Saturday closes earlier at 9pm, so plan weekend meals carefully.`,
    sections: [
      {
        h: "Where Is Nando's Doncaster York Road? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 9 at Danum Retail Park on Newcomen Road, Doncaster. Use the postcode DN5 8AS to reach the retail park entrance by car.`,
          `The retail park sits close to York Road, which gives the branch its name. The street map above shows Newcomen Road and the surrounding streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 9 Danum Retail Park, Newcomen Road, Doncaster'],
            ['Postcode', 'DN5 8AS'],
            ['Phone', '01302 495759'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Danum Retail Park',
        p: [
          `Danum Retail Park collection orders can be placed through the Nando's app or website. Choose the Newcomen Road restaurant to see collection slots still open today.`,
          `Delivery apps may reach homes across north Doncaster, with fees based on postcode. Plan your order with our [Nando's food list for York Road diners](/) page.`,
        ],
      },
      {
        h: 'Getting to Danum Retail Park From Doncaster Station',
        p: [
          `Nando's says Doncaster railway station is about an eight minute drive from the restaurant. Doncaster Interchange beside the station handles local buses and coaches too.`,
          `Check National Rail Enquiries for Doncaster train times before you set off for Danum. A short bus ride from the Interchange should then reach York Road.`,
        ],
      },
      {
        h: 'York Road and Newcomen Road Bus Stop',
        p: [
          `Nando's says the York Road and Newcomen Road stop sits right outside the retail park. From there, the restaurant is about a two minute walk away.`,
          `An access guide also notes a bus stop within 150 metres of the venue. Check Travel South Yorkshire for current routes and evening times.`,
        ],
      },
      {
        h: 'Driving to Newcomen Road in Doncaster',
        p: [
          `Drivers can enter DN5 8AS to reach Danum Retail Park on Newcomen Road. The park sits close to York Road on the northern side of Doncaster.`,
          `Saturday afternoons can bring heavier traffic into Danum Retail Park and Newcomen Road. Allow a few extra minutes if you have a York Road collection booked.`,
        ],
      },
      {
        h: 'Free Parking at Danum Retail Park',
        p: [
          `Nando's says parking at Danum Retail Park is free for visitors. An access guide adds that the car park has more than ten Blue Badge bays.`,
          `One diner review mentions a two hour free limit, which we could not confirm. Check the signs on arrival before leaving your car for longer visits.`,
        ],
      },
      {
        h: 'Halal Status at the Danum Retail Park Branch',
        p: [
          `The Danum Retail Park restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may cover other Doncaster area branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the York Road restaurant. Staff on 01302 495759 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Doncaster York Road Opening Times by Day',
        p: [
          `Danum Retail Park opens 11am to 10pm on Monday and Tuesday for all diners. Wednesday to Friday start at 11am and stay open until 10:30pm.`,
          `Saturday runs from 11am to 9pm, while Sunday opens 11am until 10pm. We checked these Newcomen Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Danum Retail Park Team',
        p: [
          `Call 01302 495759 to reach staff at Unit 9, Danum Retail Park. That number is listed on the official Nando's page for the York Road branch.`,
          `Newcomen Road staff can explain allergens, as recipes and suppliers sometimes change. Keep your order reference ready when calling about a north Doncaster collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near York Road",
        p: [
          `[Doncaster](/locations/doncaster/) at Herton Triangle is about 2.4 miles away in a straight line. Rotherham Parkgate on Stadium Way sits roughly 9.9 miles from Danum Retail Park.`,
          `Sheffield Meadowhall is about 13.4 miles south west of Newcomen Road. Barnsley at The Glass Works shopping centre also lies around 13.4 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Danum Retail Park in Doncaster?',
        a: `Yes, Nando's says parking at Danum Retail Park is free for visitors. An access guide also lists more than ten Blue Badge bays in the car park. One diner review mentions a two hour limit, which we could not confirm. Check the signs on arrival before leaving your car for a long visit.`,
      },
      {
        q: 'Which bus stop is closest to the York Road restaurant?',
        a: `Nando's names the York Road and Newcomen Road stop, right outside the retail park. The walk from that stop to the restaurant takes about two minutes. An access guide also mentions a bus stop within 150 metres of the venue. Check Travel South Yorkshire for current routes before you set off.`,
      },
      {
        q: 'What time does the York Road branch close on Saturday?',
        a: `The York Road branch closes at 9pm on Saturday after opening at 11am. Sunday runs an hour longer, with doors closing at 10pm in the evening. Newcomen Road stays open latest from Wednesday to Friday, until 10:30pm each night. Check the official Nando's page before bank holidays, when Danum hours may change.`,
      },
    ],
  },

  dorchester: {
    h1: "Nando's Dorchester | Address, Opening Times and Directions",
    title: "Nando's Dorchester | Address, Opening Times and Directions",
    keyword: "Nando's Dorchester",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/dorchester',
      'https://discoverdorchester.co.uk/place/brewery-square',
      'https://www.rateyournandos.com/restaurant/dorchester/review',
    ],
    intro: `Brewery Square brings shops and restaurants together on Weymouth Avenue in Dorchester, Dorset. This Nando's Dorchester guide covers the Dray Horse Yard address and opening hours. It also explains the station walk, parking and nearby Dorset branches. Sunday closes at 5pm, so plan weekend evening meals for Saturday.`,
    sections: [
      {
        h: "Where Is Nando's Dorchester? Address, Postcode and Map",
        p: [
          `The restaurant sits at 2 Dray Horse Yard in Brewery Square on Weymouth Avenue, Dorchester. Use the postcode DT1 1QR when planning your route into the town.`,
          `Brewery Square is a mixed shopping and dining quarter close to Dorchester South station. The street map above shows Weymouth Avenue and the streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '2 Dray Horse Yard, Brewery Square, Weymouth Avenue, Dorchester'],
            ['Postcode', 'DT1 1QR'],
            ['Phone', '01305 250208'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Brewery Square',
        p: [
          `Brewery Square collection orders run through the Nando's app and official website. Pick the Dray Horse Yard restaurant to see the collection times open today.`,
          `Delivery apps may cover homes around Dorchester, with fees depending on your exact postcode. Look through our [Nando's menu costs for Dorset diners](/) before ordering.`,
        ],
      },
      {
        h: 'Walking From Dorchester South Station',
        p: [
          `Nando's says the restaurant is a short walk from Dorchester South railway station. A local guide puts Brewery Square only about two minutes from that station.`,
          `Check National Rail Enquiries for current trains into Dorchester South before you travel. Sunday and late evening services can run less often on this line.`,
        ],
      },
      {
        h: 'Bus Travel to Weymouth Avenue in Dorchester',
        p: [
          `We found no bus stop details on the official Nando's page for Brewery Square. Local and regional buses serve Dorchester town centre and nearby streets.`,
          `Use Traveline or the Dorset Council travel pages to plan a route to DT1 1QR. Check evening times before booking a late meal at Dray Horse Yard.`,
        ],
      },
      {
        h: 'Driving to Brewery Square on Weymouth Avenue',
        p: [
          `Drivers can enter DT1 1QR to reach Brewery Square on Weymouth Avenue in Dorchester. The square sits close to Dorchester South station and the town centre streets.`,
          `Wednesday market days can bring extra traffic and busier car parks nearby. Allow a few extra minutes if you have a Brewery Square collection booked.`,
        ],
      },
      {
        h: 'Car Parks Near Brewery Square',
        p: [
          `A 2013 diner review mentions Fairfield short and long stay car parks opposite. That review says charges vary by day because of the Wednesday market.`,
          `The details may have changed since then, so check again before you travel to Dorchester. Dorset Council publishes current Dorchester car park charges on its website.`,
        ],
      },
      {
        h: 'Halal Status at the Brewery Square Branch',
        p: [
          `The Brewery Square restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Dorset branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Dorchester restaurant. Staff on 01305 250208 can also answer any questions before your visit.`,
        ],
      },
      {
        h: 'Dorchester Opening Times Across the Week',
        p: [
          `Brewery Square opens 11:30am to 10pm on Monday and Tuesday at this branch. Wednesday to Friday keep the same opening time but close at 10:30pm.`,
          `Saturday runs from 11:30am to 10pm, and Sunday closes earlier at 5pm. We checked these Dray Horse Yard hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Brewery Square Team',
        p: [
          `Ring 01305 250208 to reach staff at 2 Dray Horse Yard in Brewery Square. That number is listed on the official Nando's page for the Dorchester branch.`,
          `Brewery Square staff can explain allergens, since recipes and suppliers can change. Keep your order details ready when calling about a Dorchester collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Dorchester",
        p: [
          `[Yeovil](/locations/yeovil/) at Key Market House is about 17.9 miles away in a straight line. Poole at Tower Park sits roughly 21.4 miles east of Brewery Square.`,
          `Bournemouth Bh2 on Exeter Crescent is about 24.5 miles east of Dorchester. Bournemouth Castlepoint on Castle Lane West lies around 26.3 miles away from Weymouth Avenue.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is Brewery Square from Dorchester South station?',
        a: `Nando's says the restaurant is a short walk from Dorchester South railway station. A local guide puts Brewery Square only about two minutes from the station. That makes the train a simple choice for a meal in Dorchester town. Check National Rail Enquiries for Dorchester South services before you travel there.`,
      },
      {
        q: 'Where can I park near Brewery Square in Dorchester?',
        a: `A 2013 diner review mentions Fairfield short and long stay car parks opposite the complex. Charges there varied by day because of the Wednesday market at that time. Those details may have changed, so check current information before travelling. Dorset Council lists Dorchester car parks and tariffs on its website.`,
      },
      {
        q: 'What time does the Dorchester branch close on Sunday?',
        a: `The Dorchester branch closes at 5pm on Sunday after opening at 11:30am. Saturday runs later, closing at 10pm for evening diners at Brewery Square. Brewery Square diners get the latest evenings from Wednesday to Friday, until 10:30pm. Check the official Nando's page before bank holidays, when Dray Horse Yard hours may change.`,
      },
    ],
  },

  'dover-st-james': {
    h1: "Nando's Dover St James | Address, Opening Times and Directions",
    title: "Nando's Dover St James | Address, Opening Times and Directions",
    keyword: "Nando's Dover St James",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/dover-st-james',
      'https://stjames-dover.co.uk/car-parking',
      'https://www.stjames-dover.co.uk/getting-here',
    ],
    intro: `St James Retail Park sits in central Dover, a short walk from the bus station. This Nando's Dover St James guide covers the address, hours and parking charges. It also explains trains, buses and the nearest Kent branches. Sunday closes at 9pm after an 11:30am start at the retail park.`,
    sections: [
      {
        h: "Where Is Nando's Dover St James? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 4, St James Retail Park, on St James Street. The park says CT16 1QD takes drivers straight to its car park entrance.`,
          `St James combines shops, a cinema and restaurants in central Dover, Kent. The street map above shows St James Street and the town centre roads nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 4, St James Retail Park, St James Street, Dover'],
            ['Postcode', 'CT16 1QD'],
            ['Phone', '01304 210991'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at St James in Dover',
        p: [
          `St James collection orders can be placed through the Nando's app or official website. Pick the Dover restaurant in the app to see collection slots open today.`,
          `Delivery apps may reach homes around Dover, with fees depending on your exact postcode. Plan ahead with our [Nando's price guide for Dover diners](/) before ordering.`,
        ],
      },
      {
        h: 'Walking From Dover Priory Station to St James',
        p: [
          `St James says Dover Priory station is about a ten minute walk from the park. The official Nando's listing gives a longer estimate of around twenty minutes instead.`,
          `Allow the longer time if you are walking with children or luggage. Check National Rail Enquiries for current Dover Priory train times before travelling.`,
        ],
      },
      {
        h: 'Dover Bus Station and Local Services',
        p: [
          `St James says Dover bus station is about five minutes away on foot. Local buses link Dover with Canterbury, Folkestone, Deal and Sandwich, says the park.`,
          `A store access guide at St James notes a bus stop within 150 metres. Check Traveline for current Kent routes and evening times before you travel.`,
        ],
      },
      {
        h: 'Driving to St James Retail Park in Dover',
        p: [
          `Drivers should enter CT16 1QD, which the park says leads directly to its car park. St James sits in central Dover, close to routes used by port traffic.`,
          `Ferry traffic can make Dover roads busier at peak travel times and holidays. Allow extra minutes if you have a St James collection slot booked.`,
        ],
      },
      {
        h: 'Car Park Charges at St James Dover',
        p: [
          `St James says its car park has 445 spaces for shoppers and diners. The first hour is free with a ticket, then charges are £1.30 per hour.`,
          `Keep your ticket safe, since the free hour depends on taking one when you arrive. Check the park website for any changes to tariffs before you visit.`,
        ],
      },
      {
        h: 'Halal Status at the St James Restaurant',
        p: [
          `The St James restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list, which may name other branches across Kent.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Dover restaurant. Staff on 01304 210991 can also answer any questions before you visit.`,
        ],
      },
      {
        h: 'Dover St James Opening Times by Day',
        p: [
          `St James opens from 11:30am to 10pm on Monday and Tuesday in Dover. From Wednesday to Friday, closing moves half an hour later, to 10:30pm.`,
          `Saturday runs from 11:30am to 10pm, and Sunday closes at 9pm in the evening. We checked these St James hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the St James Team',
        p: [
          `Ring 01304 210991 to reach the restaurant team at Unit 4, St James Retail Park. That number appears on the official Nando's page for the Dover branch.`,
          `St James staff can explain allergens, since recipes and suppliers sometimes change. Keep your order details ready when calling about a Dover collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Dover",
        p: [
          `[Canterbury](/locations/canterbury/) on St Peter's Street is about 14.9 miles away in a straight line. Thanet at Westwood Cross sits roughly 16.3 miles north of St James.`,
          `Ashford Designer Outlet on Kimberley Way is about 19.0 miles to the west. Ashford at Eureka Entertainment lies around 19.4 miles from the Dover restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is parking at St James in Dover?',
        a: `The 445 space St James car park gives a free first hour with a ticket. After that first hour, parking costs £1.30 per hour at the Dover retail park. Remember to take a ticket on arrival so the free hour applies. Check the St James website for any tariff changes before you visit.`,
      },
      {
        q: 'How far is St James from Dover Priory station?',
        a: `St James describes Dover Priory station as about a ten minute walk from the park. The official Nando's listing gives a longer estimate of roughly twenty minutes. Allow the longer time if you are walking with luggage or children. Check National Rail Enquiries for current Dover Priory services before you set off.`,
      },
      {
        q: 'What time does the Dover St James branch close on Sunday?',
        a: `The Dover St James branch closes at 9pm on Sunday after opening at 11:30am. Monday, Tuesday and Saturday close an hour later, at 10pm in the evening. Wednesday to Friday stay open longest, with doors closing at 10:30pm. Check the official Nando's page before bank holidays, when St James hours may change.`,
      },
    ],
  },

  dudley: {
    h1: "Nando's Dudley | Address, Opening Times and Directions",
    title: "Nando's Dudley | Address, Opening Times and Directions",
    keyword: "Nando's Dudley",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/dudley',
      'https://www.openingtimesin.uk/nandos-dudley',
      'https://www.discoverdudley.org.uk/castlegate',
    ],
    intro: `Castlegate Leisure Park on Birmingham Road pairs films and food on the edge of Dudley. This Nando's Dudley guide covers the unit address, opening hours and nearby roads. It also explains trains, buses and other Black Country branches. Thursday and Friday stay open until 11pm for later dinners here.`,
    sections: [
      {
        h: "Where Is Nando's Dudley? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at Castlegate Leisure Park on Birmingham Road, Dudley. Use the postcode DY1 4TB when planning your route to the leisure park.`,
          `One listing places the branch just opposite the Showcase Cinema at Castlegate. The street map above shows Birmingham Road and the roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Castlegate Leisure Park, Birmingham Road, Dudley'],
            ['Postcode', 'DY1 4TB'],
            ['Phone', '01384 254018'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Castlegate Leisure Park',
        p: [
          `Castlegate collection orders run through the Nando's app and official website. Choose the Birmingham Road restaurant to see which collection times remain open today.`,
          `Delivery apps may cover homes across Dudley, with fees set by your exact postcode. Compare dishes first with our [Nando's menu and kcal list for Dudley](/) page.`,
        ],
      },
      {
        h: 'Train Travel Toward Castlegate From Dudley Port',
        p: [
          `A local listing names Dudley Port as a nearby station for the Castlegate restaurant. We could not confirm a walking time from that station to Birmingham Road.`,
          `Check National Rail Enquiries for Dudley Port trains before you travel. A map app or taxi can then cover the final stretch to the leisure park.`,
        ],
      },
      {
        h: 'Bus Travel to Castlegate in Dudley',
        p: [
          `Our search found no bus stop or route details for Castlegate Leisure Park. Birmingham Road is a main route into Dudley, so local buses may pass nearby.`,
          `Use the Network West Midlands journey planner with the postcode DY1 4TB. Check evening times before a late film and dinner at Castlegate.`,
        ],
      },
      {
        h: 'Driving to Castlegate From Burnt Tree Junction',
        p: [
          `One listing gives a one minute drive from Discovery Way and Tipton Road. The Castlegate Way roundabout and Burnt Tree Junction are listed as other approach points.`,
          `Enter DY1 4TB in your sat nav to reach the leisure park directly. Cinema evenings can make the approach roads busier at weekends.`,
        ],
      },
      {
        h: 'Parking at Castlegate Leisure Park',
        p: [
          `We found no published parking rules for Castlegate Leisure Park in our search. Leisure parks often share parking between the cinema and restaurants.`,
          `Read the Castlegate signs carefully on arrival for any time limits or charges that apply. Blue Badge holders should look for marked bays and check any posted rules.`,
        ],
      },
      {
        h: 'Halal Status at the Castlegate Branch',
        p: [
          `The Castlegate restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may cover other West Midlands branches too.`,
          `Check nandos.co.uk/halal to confirm the current position for the Dudley restaurant. Staff on 01384 254018 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Dudley Opening Times Across the Week',
        p: [
          `Castlegate opens from 11:30am to 10pm on Monday and Tuesday, and Wednesday closes at 10:30pm. Thursday and Friday stay open latest at Castlegate, with doors closing at 11pm.`,
          `Saturday opens at noon and closes at 10pm, while Sunday runs 11:30am to 4pm. We checked these Birmingham Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Castlegate Team',
        p: [
          `Call 01384 254018 to reach the restaurant team at Unit 2, Castlegate Leisure Park. That number is listed on the official Nando's page for the Dudley branch.`,
          `Castlegate staff can explain allergens, as recipes and suppliers sometimes change. Keep your order reference handy when calling about a Birmingham Road collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Dudley",
        p: [
          `[Merry Hill](/locations/merry-hill/) in the food court is about 2.9 miles away in a straight line. West Bromwich at New Square sits roughly 3.4 miles east of Castlegate.`,
          `Wednesbury Junction 9 at Gallagher Retail Park is about 4.4 miles away. Wolverhampton Queen Street lies around 5.3 miles north of the Dudley restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'What is near the Dudley Castlegate restaurant?',
        a: `A local listing places the Castlegate restaurant just opposite the Showcase Cinema in Dudley. That makes it a simple choice for a meal before or after a film. One listing also names Burnt Tree Junction and Tipton Road as nearby roads. The street map on this page shows the leisure park layout.`,
      },
      {
        q: 'Which nights does the Dudley branch stay open latest?',
        a: `The Dudley branch stays open until 11pm on Thursday and Friday nights. Castlegate closes at 10:30pm on Wednesday and at 10pm on Monday, Tuesday and Saturday. Sunday finishes much earlier, at 4pm, after an 11:30am opening at Birmingham Road. Check the official Nando's page before bank holidays, when Castlegate hours may change.`,
      },
      {
        q: 'Which station is near Castlegate Leisure Park?',
        a: `One listing places the Castlegate restaurant near Dudley Port railway station. We could not confirm the walking time from that station to Birmingham Road. A short taxi ride from the station may suit visitors arriving late in the evening. Check National Rail Enquiries for Dudley Port services and times before you travel.`,
      },
    ],
  },

  'dundee-camperdown': {
    h1: "Nando's Dundee Camperdown | Address, Opening Times and Directions",
    title: "Nando's Dundee Camperdown | Address, Opening Times and Directions",
    keyword: "Nando's Dundee Camperdown",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/dundee-camperdown',
      'https://www.euansguide.com/venues/nandos-dundee-9578/reviews/love-the-new-nandos-9040',
      'https://www.accessable.co.uk/dundee-city-council/access-guides/weavers-mill',
      'https://thecourier.co.uk/fp/news/dundee/810038/revealed-expected-opening-of-second-dundee-nandos-restaurant-located-just-off-kingsway',
    ],
    intro: `Camperdown Leisure Park on Dayton Drive sits just off the Kingsway in Dundee. This Nando's Dundee Camperdown guide covers the address, opening hours and parking. It also explains bus doubts, driving routes and other Scottish branches nearby. Dayton Drive doors open at 11:30am daily, with Sunday service running until 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Dundee Camperdown? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 5 at Camperdown Leisure Park on Dayton Drive, Dundee. Use the postcode DD2 3SQ to reach the leisure park entrance by car.`,
          `A local newspaper described the site as located just off the Kingsway. The street map above shows Dayton Drive and the roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 5, Camperdown Leisure Park, Dayton Drive, Dundee'],
            ['Postcode', 'DD2 3SQ'],
            ['Phone', '01382 812950'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Camperdown Leisure Park',
        p: [
          `Camperdown collection orders can be placed through the Nando's app or official website. Select the Dayton Drive restaurant to check collection slots available today.`,
          `Delivery apps may reach homes across west Dundee, with fees set by postcode. Compare dishes on our [Nando's menu prices for Dundee diners](/) page before you order.`,
        ],
      },
      {
        h: 'Reaching Camperdown Leisure Park Without a Car',
        p: [
          `We could not confirm a walking time from Dundee station to Camperdown Leisure Park. The park sits near the Kingsway, well away from the city centre.`,
          `Rail visitors can check ScotRail times, then plan an onward bus or taxi. The Nethergate branch suits visitors who prefer to stay in central Dundee.`,
        ],
      },
      {
        h: 'Bus Stops Near Camperdown Leisure Park',
        p: [
          `A 2019 visitor review mentions bus stops near the Camperdown restaurant on Dayton Drive. An access guide for another park venue says no stop lies within 150 metres.`,
          `Those sources conflict, so check Traveline Scotland for current stops before you travel. Evening services may run less often after dinner at Camperdown Leisure Park.`,
        ],
      },
      {
        h: 'Driving to Dayton Drive Off the Kingsway',
        p: [
          `Drivers can enter DD2 3SQ to reach Camperdown Leisure Park on Dayton Drive. A local newspaper describes the park as lying just off the Kingsway in Dundee.`,
          `Leisure trips can make the park busier on weekend evenings, so plan ahead. Allow extra minutes if you have a Camperdown collection slot booked for Saturday.`,
        ],
      },
      {
        h: 'Parking at Camperdown Leisure Park',
        p: [
          `An access guide for a nearby park venue describes a free open air car park. A 2019 review mentions several disabled spaces beside the Nando's restaurant.`,
          `We could not find an official statement for this branch, so check signs on arrival. Rules can change, especially for longer stays at busy times.`,
        ],
      },
      {
        h: 'Halal Status at the Dayton Drive Restaurant',
        p: [
          `The Dayton Drive restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Scottish branches as well.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Camperdown restaurant. Staff on 01382 812950 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Dundee Camperdown Opening Times by Day',
        p: [
          `Camperdown opens from 11:30am to 10pm on Monday and Tuesday at Dayton Drive. Wednesday to Friday at Camperdown keep that start time and close at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm at the leisure park. We checked these Camperdown hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Camperdown Team',
        p: [
          `Ring 01382 812950 to reach staff at Unit 5, Camperdown Leisure Park. That number is listed on the official Nando's page for this Dundee branch.`,
          `Dayton Drive staff can explain allergens, since recipes and suppliers can change over time. Keep your order details handy when calling about a west Dundee collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Camperdown",
        p: [
          `[Dundee Nethergate](/locations/dundee-nethergate/) in the city centre is about 2.5 miles away in a straight line. St Andrews on Market Street sits roughly 13.1 miles from Camperdown.`,
          `Perth at Inveralmond Retail Park is about 17.6 miles to the west. Fife Leisure in Dunfermline lies around 31.3 miles south of Dayton Drive.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there parking at Camperdown Leisure Park in Dundee?',
        a: `An access guide for a nearby park venue describes a free open air car park. A 2019 visitor review mentions several disabled spaces beside the Nando's restaurant. We found no official parking statement for this branch in our search. Check the signs on arrival for any time limits at Camperdown.`,
      },
      {
        q: 'Can I reach the Camperdown restaurant by bus?',
        a: `A 2019 review mentions bus stops near the restaurant, but another guide disagrees. That access guide says no stop lies within 150 metres of its park venue. The two sources conflict, so check Traveline Scotland before you set off. A taxi may suit late evening trips back to central Dundee.`,
      },
      {
        q: 'Is the Dundee Camperdown branch open late on Sunday?',
        a: `Yes, the Dundee Camperdown branch stays open until 10pm on Sunday evenings. Sunday opening begins at 11:30am, matching every other day of the week at Dayton Drive. Wednesday to Friday close half an hour later, at 10:30pm each night. Check the official Nando's page before Scottish holidays, when Camperdown hours may change.`,
      },
    ],
  },

  'dundee-nethergate': {
    h1: "Nando's Dundee Nethergate | Address, Opening Times and Directions",
    title: "Nando's Dundee Nethergate | Address, Opening Times and Directions",
    keyword: "Nando's Dundee Nethergate",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/dundee-nethergate',
      'https://www.accessable.co.uk/access-guide/dundee-city-council/city-centre-street-guide-overgate-to-wellgate',
      'https://bustimes.org/stops/6400A116',
      'https://en.parkopedia.co.uk/parking/meter/123_nethergate/dd1/dundee/',
    ],
    intro: `Nethergate runs through the west end of Dundee city centre toward the university. This Nando's Dundee Nethergate guide covers the address, opening hours and bus stops. It also explains the station walk, street parking and nearby Nando's branches in Scotland. Doors open at 11:30am daily, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Dundee Nethergate? Address, Postcode and Map",
        p: [
          `The restaurant sits at 2 to 4 Nethergate in Dundee city centre, Scotland. Use the postcode DD1 4EY when searching for the Nethergate entrance on a map.`,
          `Nethergate sits near the pedestrian zone and close to the university area. The street map above shows the restaurant and the surrounding city streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '2 to 4 Nethergate, Dundee'],
            ['Postcode', 'DD1 4EY'],
            ['Phone', '01382 204173'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Nethergate',
        p: [
          `Nethergate collection orders run through the Nando's app and official website. Choose the city centre Dundee restaurant to see collection times open today.`,
          `Delivery apps may reach homes and student flats across Dundee, with fees by postcode. Browse our [Nando's food prices for Tayside](/) page first before ordering a meal online.`,
        ],
      },
      {
        h: 'Walking From Dundee Railway Station to Nethergate',
        p: [
          `Dundee station sits about 500 metres from the Nethergate end of High Street. That distance makes the station an easy short walk for most Nethergate visitors.`,
          `Check ScotRail or National Rail Enquiries for current Dundee train times. A map app will show the quickest walking route right to the restaurant door.`,
        ],
      },
      {
        h: 'Bus Routes Stopping on Nethergate',
        p: [
          `A timetable site lists routes 5, 5a, 6, 16, 16B and 17 on Nethergate stops. Routes 72, 73B and 73C also appear at stops near the university.`,
          `The main Dundee bus station sits on Seagate, at the corner of Trades Lane. Check Traveline Scotland for current times before an evening meal.`,
        ],
      },
      {
        h: 'Driving Into Dundee City Centre for Nethergate',
        p: [
          `Nethergate lies close to the pedestrian zone, so drivers should park nearby and walk. City centre traffic can build at busy times on weekdays and Saturdays.`,
          `Dundee City Council publishes its city centre car parks and charges online. Check that page before you drive in for a meal on Nethergate.`,
        ],
      },
      {
        h: 'Street Parking Around Nethergate in Dundee',
        p: [
          `We found no car park belonging to the Nethergate restaurant itself. One parking site lists free two hour street bays elsewhere on Nethergate, Monday to Saturday.`,
          `Those bays apply from 8am to 6pm, according to that third party listing. Read every sign carefully, as Dundee street parking rules can change over time.`,
        ],
      },
      {
        h: 'Halal Status at the Nethergate Branch',
        p: [
          `The Nethergate restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list, which may name other branches in Tayside.`,
          `Check nandos.co.uk/halal to confirm the current position for the city centre restaurant. Staff on 01382 204173 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Dundee Nethergate Opening Times Through the Week',
        p: [
          `Nethergate opens from 11:30am to 10pm on Monday and Tuesday in Dundee. Wednesday to Friday open at 11:30am too, then close later at 10:30pm each evening.`,
          `Saturday and Sunday both trade from 11:30am until 10pm on Nethergate in Dundee. We checked these Nethergate hours in November 2026, so please confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Nethergate Team',
        p: [
          `Call 01382 204173 to reach staff at 2 to 4 Nethergate in Dundee. That number appears on the official Nando's page for this city centre branch.`,
          `Nethergate staff can explain allergens in detail, as recipes and suppliers sometimes change. Keep your order reference ready when calling about a Dundee city collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Nethergate",
        p: [
          `[Dundee Camperdown](/locations/dundee-camperdown/) on Dayton Drive is about 2.5 miles away in a straight line. St Andrews on Market Street sits roughly 10.6 miles to the south east.`,
          `Perth at Inveralmond Retail Park is about 19.2 miles from Nethergate. Fife Leisure in Dunfermline lies around 31.0 miles south of the restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which buses stop near the Dundee Nethergate restaurant?',
        a: `A timetable site lists routes 5, 5a, 6, 16, 16B and 17 on Nethergate. Routes 72, 73B and 73C also appear at stops near the university. The main Dundee bus station is on Seagate, at the corner of Trades Lane. Check Traveline Scotland for current times and stops before you travel to Nethergate.`,
      },
      {
        q: 'How far is Nethergate from Dundee railway station?',
        a: `An access guide puts the station 500 metres from the Nethergate end of High Street. That short distance makes walking a simple option for most visitors arriving by train. Check ScotRail for current train times before planning your meal. A map app will show the quickest route to the restaurant entrance.`,
      },
      {
        q: 'Can I park on Nethergate in Dundee?',
        a: `One parking site lists free two hour street bays elsewhere on Nethergate. Those bays apply Monday to Saturday from 8am to 6pm, according to that listing. The Nethergate restaurant itself has no car park that we could find online. Check Dundee City Council pages for city centre car parks and charges.`,
      },
    ],
  },

  durham: {
    h1: "Nando's Durham | Address, Opening Times and Directions",
    title: "Nando's Durham | Address, Opening Times and Directions",
    keyword: "Nando's Durham",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/durham',
      'https://thisisdurham.com/food-and-drink/walkergate-p438491',
      'https://www.durham.ac.uk/media/durham-university/visit-us/Parking-and-Shuttle-Buses.pdf',
      'https://www.openingtimesin.uk/nandos-durham',
    ],
    intro: `Walkergate brings bars and restaurants together on Freeman's Place in central Durham. This Nando's Durham guide covers the unit address, opening hours and parking. It also explains the station walk, local buses and nearby branches in the north east. Doors open at 11:30am daily, and Sunday stays open until 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Durham? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 5 at Walkergate on Freeman's Place in Durham city centre. Use the postcode DH1 1SQ when searching for the Walkergate complex.`,
          `Walkergate is a leisure quarter with its own car park in the city centre. The street map above shows Freeman's Place and the surrounding streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', "Unit 5, Walkergate, Freeman's Place, Durham"],
            ['Postcode', 'DH1 1SQ'],
            ['Phone', '0191 384 5424'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Walkergate',
        p: [
          `Walkergate collection orders can be placed through the Nando's app or official website. Pick the Freeman's Place restaurant to see the collection slots open today.`,
          `Delivery apps may reach homes and colleges around Durham, with fees set by postcode. Check our [Nando's menu with calories for Durham](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Durham Station to Walkergate',
        p: [
          `Nando's says the restaurant is about a ten minute walk from Durham railway station. Another online listing simply calls it a short walk from the railway station.`,
          `Check National Rail Enquiries for current Durham train times before you travel. A map app can show the walking route down to Freeman's Place.`,
        ],
      },
      {
        h: 'Buses Near Freeman\'s Place in Durham',
        p: [
          `One listing names a Freeman's Place bus stop near the restaurant, without listing routes. Nando's notes that routes X7, 6 and 56 reach Durham University in about seven minutes.`,
          `Check Traveline or Durham County Council pages for current routes to Walkergate. Park and Ride buses also serve central Durham from edge of town sites.`,
        ],
      },
      {
        h: 'Driving Into Durham for Walkergate',
        p: [
          `Drivers can enter DH1 1SQ to reach the Walkergate car park in central Durham. City centre streets are narrow and can be busy at peak times.`,
          `Durham Park and Ride sites offer free parking with regular buses into the centre. That option can suit visitors who prefer to avoid city traffic.`,
        ],
      },
      {
        h: 'Parking at Walkergate Car Park',
        p: [
          `Nando's points drivers to paid parking at Walkergate, close to the restaurant. A local guide says the car park has about 500 spaces and never closes.`,
          `A Durham University guide also confirms that charges apply in city centre car parks. Check current Walkergate tariffs on the signs before you leave your car.`,
        ],
      },
      {
        h: 'Halal Status at the Walkergate Restaurant',
        p: [
          `The Walkergate restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other County Durham branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Durham restaurant. Staff on 0191 384 5424 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Durham Opening Times on Each Day',
        p: [
          `Walkergate opens from 11:30am to 10pm on Monday and Tuesday in Durham. From Wednesday to Friday the Durham restaurant stays open later, closing at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm at Freeman's Place. We checked these Walkergate hours in November 2026, so please confirm holidays online first.`,
        ],
      },
      {
        h: 'Phone Number for the Walkergate Team',
        p: [
          `Ring 0191 384 5424 to reach staff at Unit 5, Walkergate in Durham. That number is listed on the official Nando's page for this city branch.`,
          `Walkergate staff can explain allergens in detail, since recipes and suppliers sometimes change. Keep your order details ready when calling about a Durham collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Durham",
        p: [
          `[Bishop Auckland](/locations/bishop-auckland/) is about 10.7 miles away in a straight line. Sunderland on High Street West sits roughly 11.9 miles north east of Walkergate.`,
          `Boldon on Abingdon Way is about 12.5 miles from the Durham city centre restaurant. Gateshead at Trinity Square lies around 12.8 miles north of the restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park for the Durham Walkergate restaurant?',
        a: `Nando's points drivers to the paid Walkergate car park, close to the restaurant. A local guide says it holds about 500 spaces and opens around the clock. Durham Park and Ride sites offer free parking with buses into the centre. Check current tariffs before you leave your car in the city.`,
      },
      {
        q: 'How far is Walkergate from Durham railway station?',
        a: `Nando's says the restaurant is about a ten minute walk from Durham station. Another listing simply describes the route as a short walk from the station. Check National Rail Enquiries for current trains into Durham before you set off. A map app will show the walking route down to Freeman's Place and Walkergate.`,
      },
      {
        q: 'Is the Durham branch open late on Sunday?',
        a: `Yes, the Durham branch stays open until 10pm on Sunday evenings for dinner. Sunday opening starts at 11:30am, the same as every other day at Walkergate. From Wednesday to Friday, Walkergate closes half an hour later at 10:30pm. Check the official Nando's page before bank holidays, when Durham hours may change.`,
      },
    ],
  },

  'ealing-bond-street': {
    h1: "Nando's Ealing Bond Street | Address, Opening Times and Directions",
    title: "Nando's Ealing Bond Street | Address, Opening Times and Directions",
    keyword: "Nando's Ealing Bond Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/ealing-bond-street',
      'https://www.nandos.ie/restaurants/ealing-bond-street',
      'https://www.nandos.co.uk/explore/blog/restaurant-refurb-ealing-bond-street',
      'https://ealing.nub.news/news/local-news/nandos-ealing-reopens-after-six-week-refurb-236814',
      'https://tripaligner.com/countries/united-kingdom-34/destinations/london-38198/places/nando-s-ealing-bond-street-2370647',
    ],
    intro: `Bond Street runs through central Ealing, a short walk from Ealing Broadway station. This Nando's Ealing Bond Street guide covers the address, hours and travel options. It also explains bus stops, street parking and the closest west London branches. Thursday and Friday stay open until 11pm at this W5 restaurant.`,
    sections: [
      {
        h: "Where Is Nando's Ealing Bond Street? Address, Postcode and Map",
        p: [
          `The restaurant stands at 1 to 5 Bond Street in Ealing, west London. Use the postcode W5 5AP to find the Bond Street entrance on a map.`,
          `Nando's reopened this branch after a refurbishment, according to local news reports. The street map above shows Bond Street and the town centre roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '1 to 5 Bond Street, Ealing, London'],
            ['Postcode', 'W5 5AP'],
            ['Phone', '020 8567 8093'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From Bond Street in Ealing',
        p: [
          `Bond Street collection orders run through the Nando's app and official website. Choose the Ealing Bond Street restaurant to see collection times still open today.`,
          `Delivery apps may cover homes around Ealing, with fees set by each postcode. Check dishes first on our [Nando's menu prices for W5 diners](/) page before you order.`,
        ],
      },
      {
        h: 'Walking From Ealing Broadway Station to Bond Street',
        p: [
          `Nando's says Ealing Broadway is roughly a seven minute walk from the restaurant. Elizabeth line and Great Western Railway trains both stop at Ealing Broadway.`,
          `Another listing gives a slightly shorter six minute walk from the same station. Check TfL or National Rail Enquiries for current Ealing Broadway services before leaving.`,
        ],
      },
      {
        h: 'Bus Stops Near Bond Street and Ealing Christchurch',
        p: [
          `The Nando's Ireland page lists routes 65 and N65 at the Bond Street stop. Routes 207, 483, N83, N207 and SL8 stop at Ealing Christchurch, says the same page.`,
          `An Ealing Townhall stop is also listed close to the Bond Street restaurant. Route lists differ between sources, so check TfL journey planner before travelling.`,
        ],
      },
      {
        h: 'Driving Into Ealing Town Centre for Bond Street',
        p: [
          `Drivers can enter W5 5AP to reach Bond Street in central Ealing. Ealing sits inside the London ULEZ, so check your vehicle on the TfL website.`,
          `Town centre traffic can slow journeys at busy times on weekdays and Saturdays. Allow extra minutes if you have a Bond Street collection slot booked tonight.`,
        ],
      },
      {
        h: 'Pay and Display Parking on Bond Street',
        p: [
          `Nando's mentions on street pay and display parking on Bond Street itself. We found no published tariffs or time limits for those Ealing bays.`,
          `Read the machine and signs carefully before leaving your car on Bond Street. Ealing Council publishes current parking rules and charges on its own website for drivers.`,
        ],
      },
      {
        h: 'Halal Status at the Bond Street Restaurant',
        p: [
          `The Bond Street restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may name other west London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Ealing restaurant. Staff on 020 8567 8093 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Ealing Bond Street Opening Times for Every Day',
        p: [
          `Bond Street opens from 11:30am to 10pm on Monday and Tuesday in Ealing. Wednesday closes at 10:30pm, while Thursday and Friday run until 11pm at night.`,
          `Saturday and Sunday both open at 11:30am and close at 10pm on Bond Street. We checked these W5 hours in November 2026, so confirm holiday changes online.`,
        ],
      },
      {
        h: 'Phone Number for the Bond Street Team',
        p: [
          `Call 020 8567 8093 to reach the restaurant team at 1 to 5 Bond Street. That number is listed on the official Nando's page for this Ealing branch.`,
          `Bond Street staff can talk through allergens, since recipes and suppliers can change. Have your order reference ready when calling about a W5 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Ealing Bond Street",
        p: [
          `[Ealing Common](/locations/ealing-common/) on Uxbridge Road is about 0.8 miles away in a straight line. Park Royal at Royale Leisure Park sits roughly 1.4 miles from Bond Street.`,
          `Greenford at Westway Cross Shopping Park is about 2.5 miles from the restaurant. Chiswick on Chiswick High Road also lies around 2.5 miles from Bond Street.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is closest to Ealing Bond Street?',
        a: `Ealing Broadway is the nearest station, about a seven minute walk according to Nando's. Elizabeth line and Great Western Railway services both call at that station. Another listing suggests the walk takes closer to six minutes from the platforms. Check TfL for any planned weekend closures before you travel into Ealing.`,
      },
      {
        q: 'Is there parking near the Ealing Bond Street restaurant?',
        a: `Nando's mentions on street pay and display bays along Bond Street in Ealing. We could not find the tariffs or maximum stay for those bays. Read the payment machine carefully before leaving your car in the town centre. Ealing Broadway station offers an easy train option if nearby spaces are full.`,
      },
      {
        q: 'Which nights does the Ealing Bond Street branch close latest?',
        a: `The Nando's Ealing Bond Street branch stays open until 11pm on Thursday and Friday. Wednesday service ends at 10:30pm after the usual 11:30am opening time each week. Monday, Tuesday, Saturday and Sunday all close at 10pm on Bond Street. Check the official Nando's page before bank holidays, as W5 hours may change.`,
      },
    ],
  },

  'ealing-common': {
    h1: "Nando's Ealing Common | Address, Opening Times and Directions",
    title: "Nando's Ealing Common | Address, Opening Times and Directions",
    keyword: "Nando's Ealing Common",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/eat/restaurants/ealing-common',
      'https://www.openingtimesin.uk/nandos-ealing-common/amp',
    ],
    intro: `Station Buildings on Uxbridge Road sit right beside Ealing Common tube station. This Nando's Ealing Common guide covers the address, opening hours and tube links. It also explains bus routes, driving tips and four nearby west London branches. Doors open at 11:30am every day, with Sunday closing at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Ealing Common? Address, Postcode and Map",
        p: [
          `The restaurant sits at 1 to 2 Station Buildings on Uxbridge Road, Ealing. Use the postcode W5 3NU to find Station Buildings quickly on a map.`,
          `Nando's describes the branch as sitting next to Ealing Common station. The street map above shows Uxbridge Road and the W5 streets around the station.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '1 to 2 Station Buildings, Uxbridge Road, Ealing, London'],
            ['Postcode', 'W5 3NU'],
            ['Phone', '020 8992 2290'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Ealing Common',
        p: [
          `Ealing Common collection orders can be placed through the Nando's app or website. Pick the Uxbridge Road restaurant to check which collection slots remain today.`,
          `Delivery apps may serve homes near Ealing Common, with fees based on postcode. Look over our [Nando's calorie and price list for Ealing Common](/) page before ordering.`,
        ],
      },
      {
        h: 'Tube Stations Near the Uxbridge Road Restaurant',
        p: [
          `Nando's says the restaurant sits beside Ealing Common station on Uxbridge Road. A third party listing says District and Piccadilly line trains serve Ealing Common.`,
          `North Ealing station is about fifteen minutes away on foot, according to Nando's. Acton Town is roughly a twenty minute walk, so check TfL before travelling.`,
        ],
      },
      {
        h: 'Bus Routes Around Ealing Common Station',
        p: [
          `One listing names routes 207, 218, 483, N7, E11, N83, SL8 and N207 nearby. Stops are listed at Ealing Common Station, Birch Grove, Twyford Avenue and Gunnersbury Avenue.`,
          `Third party route lists can fall out of date as TfL changes services. Check the TfL journey planner for current buses before heading to W5 3NU.`,
        ],
      },
      {
        h: 'Driving to Uxbridge Road in Ealing Common',
        p: [
          `Drivers can enter W5 3NU to reach Station Buildings on Uxbridge Road. Uxbridge Road is a main west London route and can be busy at peak times.`,
          `Ealing lies within the London ULEZ, so check your car on the TfL site. Allow extra minutes if you have an Ealing Common collection slot booked.`,
        ],
      },
      {
        h: 'Parking Advice for the Ealing Common Branch',
        p: [
          `We found no parking details for the Ealing Common restaurant in our search. The tube station next door makes public transport the simpler choice here.`,
          `Drivers should read any street signs carefully before leaving a car nearby. Ealing Council lists its car parks and controlled parking zones on the council website.`,
        ],
      },
      {
        h: 'Halal Status at the Ealing Common Restaurant',
        p: [
          `The Ealing Common restaurant is not part of the halal list on this site. Nando's keeps a longer official list, which may name other branches in Ealing.`,
          `Check nandos.co.uk/halal to confirm the current position for the Uxbridge Road restaurant. Staff on 020 8992 2290 can also help with questions before you go.`,
        ],
      },
      {
        h: 'Ealing Common Opening Times Through the Week',
        p: [
          `Ealing Common opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday, Thursday and Friday keep the same start but close at 10:30pm.`,
          `Saturday and Sunday run from 11:30am to 10pm beside the Ealing Common tube station. We checked these Uxbridge Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Ealing Common Team',
        p: [
          `Ring 020 8992 2290 to reach the team at 1 to 2 Station Buildings. The number appears on the official Nando's page for the Ealing Common branch.`,
          `Ealing Common staff can explain allergens, since recipes and suppliers may change. Keep your order details close when phoning about an Uxbridge Road collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Ealing Common",
        p: [
          `[Ealing Bond Street](/locations/ealing-bond-street/) is about 0.8 miles away in a straight line. Park Royal at Royale Leisure Park on Kendal Avenue sits roughly 1.1 miles away.`,
          `Chiswick on Chiswick High Road is about 1.8 miles from Station Buildings. Shepherds Bush, further along Uxbridge Road, lies around 2.5 miles from the restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which tube lines serve Ealing Common station?',
        a: `A third party listing says District and Piccadilly line trains call at Ealing Common. Nando's describes the restaurant as sitting right next to that station. North Ealing and Acton Town are further away, at fifteen and twenty minutes on foot. Check TfL for planned weekend closures before you travel to the restaurant.`,
      },
      {
        q: 'Is there a car park at the Ealing Common restaurant?',
        a: `We found no car park details for this branch during our research online. Its spot beside the tube station makes travel by train the easier option overall. Drivers should check street signs and Ealing Council parking pages before arriving. Several bus routes also stop close to Station Buildings on Uxbridge Road.`,
      },
      {
        q: 'What time does the Ealing Common branch close on Sunday?',
        a: `The Nando's Ealing Common branch closes at 10pm on Sunday after an 11:30am opening. Saturday, Monday and Tuesday follow the same pattern beside the tube station. Wednesday to Friday stay open half an hour longer, until 10:30pm at Station Buildings. Check the official page before bank holidays, since Ealing hours may change.`,
      },
    ],
  },

  'earls-court': {
    h1: "Nando's Earls Court | Address, Opening Times and Directions",
    title: "Nando's Earls Court | Address, Opening Times and Directions",
    keyword: "Nando's Earls Court",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/earls-court',
      'https://www.openingtimesin.uk/nandos-earls-court',
      'https://wanderlog.com/place/details/2245909/nandos-earls-court',
      'https://www.justpark.com/uk/parking/london/fulham/nandos',
    ],
    intro: `Earls Court Road is home to this branch, close to Earls Court tube station. This Nando's Earls Court guide covers the address, opening hours and tube links. It also covers bus routes, parking options and nearby Kensington branches. Sunday closes earlier than other days, at 8pm in the evening.`,
    sections: [
      {
        h: "Where Is Nando's Earls Court? Address, Postcode and Map",
        p: [
          `The restaurant stands at 204 Earls Court Road in Earl's Court, London. Use the postcode SW5 9QF when searching for the Earls Court Road entrance.`,
          `A third party listing places the tube station only around 210 feet away. The street map above shows Earls Court Road and the nearby side streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', "204 Earls Court Road, Earl's Court, London"],
            ['Postcode', 'SW5 9QF'],
            ['Phone', '020 7259 2544'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Earls Court Road',
        p: [
          `Earls Court Road collection orders run through the Nando's app and official website. Select the SW5 restaurant to see which collection times are free today.`,
          `Delivery apps may reach flats and hotels around Earl's Court, with postcode fees. Browse our [Nando's menu prices for SW5 visitors](/) page before you order tonight.`,
        ],
      },
      {
        h: 'Earls Court and West Brompton Stations Nearby',
        p: [
          `Nando's describes the restaurant as close to Earls Court tube station. A third party listing names the District and Piccadilly lines at that station.`,
          `West Brompton station is about a ten minute walk from the restaurant, according to Nando's. Check TfL for planned weekend closures before you travel to SW5 for dinner.`,
        ],
      },
      {
        h: 'Bus Routes Near Earls Court Station',
        p: [
          `A third party listing names routes 74, 328, 430, C1 and C3 near the restaurant. Night routes N31, N74 and N97 also appear on that same list.`,
          `The listing says local buses serve Earls Court Station and Cromwell Hospital stops. Check TfL live arrivals for current Earls Court Road buses before setting off.`,
        ],
      },
      {
        h: 'Driving to Earls Court Road in SW5',
        p: [
          `Drivers can enter SW5 9QF to reach 204 Earls Court Road in west London. The whole of London sits within the ULEZ, so check your vehicle with TfL.`,
          `A reviewer notes that parking near the restaurant may be difficult to find. The tube or bus may suit many visitors better than driving into SW5.`,
        ],
      },
      {
        h: 'Parking Options Around Earls Court Road',
        p: [
          `We found no official Nando's parking information for the Earls Court Road branch. JustPark lists paid spaces nearby, including one car park near West Brompton station.`,
          `Another JustPark car park on Earls Court Road has a 2.1 metre height limit. Check availability and terms on the booking site before you drive over.`,
        ],
      },
      {
        h: 'Halal Status at the Earls Court Road Restaurant',
        p: [
          `The Earls Court Road restaurant does not appear on the halal list kept here. Nando's keeps a longer official list that may include other Kensington branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the SW5 restaurant on Earls Court Road. Staff on 020 7259 2544 can also answer your questions before you visit.`,
        ],
      },
      {
        h: 'Earls Court Opening Times From Monday to Sunday',
        p: [
          `Earls Court Road opens from 11:30am to 10pm on both Monday and Tuesday. From Wednesday to Friday, the SW5 restaurant stays open later until 10:30pm.`,
          `Saturday runs from 11:30am to 10pm, while Sunday ends earlier at 8pm. We checked these Earls Court Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Earls Court Road Team',
        p: [
          `Call 020 7259 2544 to reach the restaurant team at 204 Earls Court Road. That number is shown on the official Nando's page for this London branch.`,
          `SW5 staff can explain allergens, as recipes and suppliers sometimes change over time. Keep your order reference handy when calling about an Earls Court collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Earls Court",
        p: [
          `[Kensington High Street](/locations/kensington-high-street/) is about 0.5 miles away in a straight line. Gloucester Road in South Kensington is also roughly 0.5 miles from Earls Court Road.`,
          `Fulham Broadway at the Fulham Broadway Retail Centre is about 0.8 miles away. Notting Hill on Notting Hill Gate lies around 1.2 miles from the SW5 restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which tube station is nearest to the Earls Court restaurant?',
        a: `Earls Court tube station is the closest, served by the District and Piccadilly lines. A third party listing puts that station only about 210 feet from the door. West Brompton is another option, roughly ten minutes away on foot. Check TfL before travelling, since weekend line closures can affect both stations.`,
      },
      {
        q: 'Is parking easy near the Earls Court restaurant?',
        a: `A reviewer warns that parking near the restaurant may be difficult to find. Nando's publishes no parking information for this branch that we could find. JustPark lists paid spaces nearby, so compare prices and terms before booking. The tube may be simpler, with Earls Court station very close to the restaurant.`,
      },
      {
        q: 'What time does the Earls Court branch close on Sunday?',
        a: `The Nando's Earls Court branch closes at 8pm on Sunday, its earliest finish. Sunday still opens at 11:30am, just like every other day of the week. Wednesday to Friday trade latest at 204 Earls Court Road, until 10:30pm. Check the official page before bank holidays, because SW5 hours may change at short notice.`,
      },
    ],
  },

  'east-croydon': {
    h1: "Nando's East Croydon | Address, Opening Times and Directions",
    title: "Nando's East Croydon | Address, Opening Times and Directions",
    keyword: "Nando's East Croydon",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/east-croydon',
      'https://croydonbid.com/explore/nandos/',
      'https://www.rateyournandos.com/restaurant/croydon-george-street/review',
      'https://www.croydon.gov.uk/parking/find-council-car-parks-croydon/east-croydon-surface-car-park',
      'https://www.justpark.com/uk/parking/london/croydon/nandos',
      'https://tripaligner.com/countries/united-kingdom-34/destinations/london-38198/places/nando-s-east-croydon-20999828',
    ],
    intro: `George Street in central Croydon is a short walk from East Croydon station. This Nando's East Croydon guide covers the address, opening hours and car parks. It also explains trains, trams, buses and four nearby south London branches. Sunday closes early at 6pm, so plan weekend dinners here carefully.`,
    sections: [
      {
        h: "Where Is Nando's East Croydon? Address, Postcode and Map",
        p: [
          `The restaurant sits at 95 George Street in the centre of Croydon. Nando's gives the postcode CR9 2NS, while Croydon BID lists CR0 1LD instead.`,
          `Either postcode should bring you close to the George Street entrance on a map. The street map above shows George Street and the roads around East Croydon.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '95 George Street, Croydon'],
            ['Postcode', 'CR9 2NS'],
            ['Phone', '020 3955 6869'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on George Street in Croydon',
        p: [
          `George Street collection orders can be placed in the Nando's app or online. Pick the East Croydon restaurant to view the collection slots open today.`,
          `Delivery apps may cover homes and offices across Croydon, with postcode based fees. Check our [Nando's prices for George Street diners](/) page before you place an order.`,
        ],
      },
      {
        h: 'Walking From East Croydon Station to George Street',
        p: [
          `Nando's says the restaurant is about a three minute walk from East Croydon station. Another listing gives an even shorter estimate of around one minute on foot.`,
          `Nando's mentions both train and tram travel via East Croydon in its directions. Check National Rail Enquiries or TfL for current Croydon services before you leave.`,
        ],
      },
      {
        h: 'Buses and Trams Near the George Street Restaurant',
        p: [
          `Nando's points to a bus stop about one minute from the George Street door. A review says the branch sits close to Croydon tram and bus stops.`,
          `We could not confirm which bus routes or tram stop serve this address. Use the TfL journey planner with the postcode CR9 2NS before setting off.`,
        ],
      },
      {
        h: 'Driving Into Central Croydon for George Street',
        p: [
          `Drivers can enter CR9 2NS to reach George Street in central Croydon. Croydon falls within the London ULEZ, so check your vehicle on the TfL site.`,
          `Town centre roads around East Croydon can be busy during weekday rush hours. Allow extra minutes if you have a George Street collection slot booked.`,
        ],
      },
      {
        h: 'Ruskin Square and Other Parking Near George Street',
        p: [
          `Nando's names Ruskin Square car park as the nearest, about five minutes away on foot. Croydon Council also runs an East Croydon surface car park.`,
          `One JustPark page says street spaces are often available before 8am or after 6pm. Read every sign carefully, since Croydon street parking rules vary by road.`,
        ],
      },
      {
        h: 'Halal Status at the George Street Restaurant',
        p: [
          `The George Street restaurant is not on the halal list kept on this site. Nando's keeps a longer official list, which may cover other Croydon branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the East Croydon restaurant. Staff on 020 3955 6869 can also answer any questions before your visit.`,
        ],
      },
      {
        h: 'East Croydon Opening Times Across the Week',
        p: [
          `George Street opens from 11:30am to 10pm on Monday and Tuesday in Croydon. Wednesday to Friday share that 11:30am start time and close at 10:30pm.`,
          `Saturday runs from 11:30am until 10pm, but Sunday closes much earlier at 6pm. We checked these George Street hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the George Street Team',
        p: [
          `Ring 020 3955 6869 to reach the restaurant team at 95 George Street. That number appears on the official Nando's page for the East Croydon branch.`,
          `George Street staff can explain allergens, since recipes and suppliers sometimes change. Keep your order details handy when calling about a central Croydon collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near East Croydon",
        p: [
          `[Croydon Valley Leisure Park](/locations/croydon-valley-leisure-park/) is about 1.3 miles away in a straight line. Croydon Colonnades on Purley Way sits roughly 1.5 miles from George Street.`,
          `Crystal Palace on Westow Street is about 3.0 miles from the restaurant. Beckenham on its High Street lies around 3.5 miles from the George Street branch.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is George Street from East Croydon station?',
        a: `Nando's puts the restaurant about three minutes on foot from East Croydon station. Another listing suggests the walk may take as little as one minute. Either way, the George Street branch suits rail and tram passengers passing through Croydon. Check National Rail Enquiries for current East Croydon services before travelling to dinner.`,
      },
      {
        q: 'Where can I park near the East Croydon restaurant?',
        a: `Nando's names Ruskin Square as the nearest car park, about five minutes away. Croydon Council also lists an East Croydon surface car park on its website. A JustPark page says Croydon street spaces are easier before 8am or after 6pm. Check tariffs and signs before leaving your car near George Street.`,
      },
      {
        q: 'What time does the East Croydon branch close on Sunday?',
        a: `The Nando's East Croydon branch closes at 6pm on Sunday, its earliest finish. Sunday still opens at 11:30am, giving a shorter day for weekend visitors. Wednesday to Friday stay open latest on George Street each week, until 10:30pm. Check the official Nando's page before bank holidays, when Croydon town centre hours may change.`,
      },
    ],
  },

  'east-kilbride': {
    h1: "Nando's East Kilbride | Address, Opening Times and Directions",
    title: "Nando's East Kilbride | Address, Opening Times and Directions",
    keyword: "Nando's East Kilbride",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/east-kilbride',
      'https://www.accessable.co.uk/primark/access-guides/primark-east-kilbride',
      'https://www.southlanarkshire.gov.uk/directory_record/91869/cornwall_street_east_kilbride_blue_badge_holders',
      'https://www.spt.co.uk/bus/bus-stations-travel-information/bus-stations/east-kilbride-bus-station/',
    ],
    intro: `Cornwall Street in East Kilbride town centre is home to this Lanarkshire branch. This Nando's East Kilbride guide covers the address, opening hours and car parks. It also explains the bus station, driving tips and nearby Glasgow branches. Thursday has the earliest start of the week, opening at 11am.`,
    sections: [
      {
        h: "Where Is Nando's East Kilbride? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit C1 at 300 Cornwall Street, East Kilbride, in Lanarkshire. Use the postcode G74 1LL when searching for the Cornwall Street entrance.`,
          `A council listing links a Cornwall Street car park to the shopping centre. The street map above shows Cornwall Street and the surrounding town centre roads.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit C1, 300 Cornwall Street, East Kilbride'],
            ['Postcode', 'G74 1LL'],
            ['Phone', '01355 238187'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Cornwall Street',
        p: [
          `Cornwall Street collection orders run through the Nando's app and official website. Choose the East Kilbride restaurant to see which collection times remain today.`,
          `Delivery apps may reach homes across East Kilbride, with fees set by postcode. Look through our [Nando's menu and price list for Lanarkshire](/) page before ordering dinner.`,
        ],
      },
      {
        h: 'Rail Travel to East Kilbride Town Centre',
        p: [
          `We could not confirm a walking time from East Kilbride station to Cornwall Street. A council directory also lists Hairmyres railway station among local parking sites.`,
          `Check ScotRail times before travelling, then use a map app for the final walk. Buses into the town centre may suit visitors coming from further afield.`,
        ],
      },
      {
        h: 'East Kilbride Bus Station and Cornwall Street Stops',
        p: [
          `East Kilbride bus station sits at 7 Olympia Way, according to SPT. Several stops also lie on or near Cornwall Street, including one on Rothesay Street.`,
          `We did not confirm which routes stop closest to the Cornwall Street restaurant entrance. Check Traveline Scotland or SPT for current Lanarkshire bus times before travelling.`,
        ],
      },
      {
        h: 'Driving to Cornwall Street in East Kilbride',
        p: [
          `Drivers can enter G74 1LL to reach Cornwall Street in the town centre. SPT notes plenty of parking in shopping centre car parks beside the bus station.`,
          `Shopping trips can make town centre roads busier on Saturday afternoons in East Kilbride. Allow extra minutes if you have an East Kilbride collection slot booked.`,
        ],
      },
      {
        h: 'Car Parks Near the Cornwall Street Restaurant',
        p: [
          `An access guide names East Kilbride Car Park 2, off Cornwall Street, as nearby. That guide was written for a nearby store, so treat it as general guidance.`,
          `A council car park on Cornwall Street is reserved for Blue Badge holders only. We could not confirm charges, so check South Lanarkshire Council pages first.`,
        ],
      },
      {
        h: 'Halal Status at the Cornwall Street Restaurant',
        p: [
          `The Cornwall Street restaurant does not appear on the halal list on this site. Nando's keeps a longer official list that may include other Lanarkshire branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the East Kilbride restaurant. Staff on 01355 238187 can also answer any questions before you travel over.`,
        ],
      },
      {
        h: 'East Kilbride Opening Times on Each Day',
        p: [
          `Cornwall Street opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday and Friday run from 11:30am to 10:30pm, while Thursday starts at 11am.`,
          `Thursday also closes at 10:30pm, and weekends run from 11:30am to 10pm. We checked these Cornwall Street hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Cornwall Street Team',
        p: [
          `Call 01355 238187 to reach the team at Unit C1, 300 Cornwall Street. That number is listed on the official Nando's page for East Kilbride.`,
          `Cornwall Street staff can explain allergens in full, as recipes and suppliers can change. Have your order details ready when calling about a G74 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near East Kilbride",
        p: [
          `[Hamilton](/locations/hamilton/) at Hamilton Palace Towers is about 5.8 miles away in a straight line. Glasgow St Enoch East End Leisure sits roughly 7.3 miles from Cornwall Street.`,
          `Glasgow St Enoch Square, inside the St Enoch Centre, is about 7.4 miles away. Glasgow Springfield Quay on Paisley Road West lies around 7.6 miles from here.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park near the East Kilbride restaurant?',
        a: `A nearby store's access guide names East Kilbride Car Park 2 off Cornwall Street. SPT also mentions plenty of shopping centre parking beside the bus station. One Cornwall Street council car park is for Blue Badge holders only. Check South Lanarkshire Council pages for current charges before you drive into town.`,
      },
      {
        q: 'Is East Kilbride bus station near the restaurant?',
        a: `East Kilbride bus station sits at 7 Olympia Way in the town centre. We could not confirm the exact walking time to Cornwall Street from there. Several bus stops also sit on or near Cornwall Street itself, says one listing. Check Traveline Scotland for current routes and evening times before you set off.`,
      },
      {
        q: 'Which day does the East Kilbride branch open earliest?',
        a: `The Nando's East Kilbride branch opens earliest on Thursday, at 11am in the morning. Every other day of the week starts half an hour later, at 11:30am. Wednesday to Friday close at 10:30pm, while other days finish at 10pm. Check the official Nando's page before holidays, as Lanarkshire hours may change.`,
      },
    ],
  },

  eastbourne: {
    h1: "Nando's Eastbourne | Address, Opening Times and Directions",
    title: "Nando's Eastbourne | Address, Opening Times and Directions",
    keyword: "Nando's Eastbourne",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/eastbourne',
      'https://thebeaconeastbourne.com/parking/',
      'https://www.visiteastbourne.com/information/product-catch-all/the-beacon-car-park-p1241501',
    ],
    intro: `The Beacon on Ashford Road is a shopping centre in Eastbourne town centre. This Nando's Eastbourne guide covers the unit address, opening hours and parking rules. It also explains the station walk, buses and the nearest Sussex branches. Every day opens at 11am, while Sunday closes early at 6pm.`,
    sections: [
      {
        h: "Where Is Nando's Eastbourne? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit R03 at The Beacon on Ashford Road, Eastbourne. Use the postcode BN21 3NW when planning your route to the shopping centre.`,
          `Nando's describes the unit as opposite Cineworld and close to Eastbourne station. The street map above shows Ashford Road and the streets around The Beacon.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit R03, The Beacon, Ashford Road, Eastbourne'],
            ['Postcode', 'BN21 3NW'],
            ['Phone', '01323 430649'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at The Beacon Eastbourne',
        p: [
          `Beacon collection orders can be placed through the Nando's app or official website. Choose the Ashford Road restaurant to check which collection slots are open.`,
          `Delivery apps may cover homes around Eastbourne, with fees set by your postcode. Plan your order with our [Nando's menu prices for East Sussex diners](/) page.`,
        ],
      },
      {
        h: 'Walking From Eastbourne Station to The Beacon',
        p: [
          `Nando's says the restaurant is close to Eastbourne railway station in the town centre. We could not confirm an exact walking time from the platforms to Ashford Road.`,
          `A map app will show the quickest route into The Beacon from the station. Check National Rail Enquiries for Eastbourne train times before you set off.`,
        ],
      },
      {
        h: 'Bus Travel to The Beacon in Eastbourne',
        p: [
          `Our search found no bus stop or route details specific to this restaurant. The Beacon sits in Eastbourne town centre, so local buses may stop nearby.`,
          `Use Traveline South East with the postcode BN21 3NW to plan a journey. Check evening times carefully if you plan a late meal after a film.`,
        ],
      },
      {
        h: 'Driving to The Beacon From Ashford Road',
        p: [
          `The Beacon says drivers should follow the car park signs from Ashford Road. The car park has a 5 foot 11 inch height restriction for vehicles.`,
          `Taller vans and roof boxes may not fit, so check before you arrive. Motorcycles and coaches cannot use The Beacon car park, according to the centre.`,
        ],
      },
      {
        h: 'Parking Rules at The Beacon Car Park',
        p: [
          `The Beacon car park has about 1,000 spaces, including 35 disabled bays. Payment is ticketless, so drivers enter their registration at the machine on leaving.`,
          `The centre says no Blue Badge concessions apply and overnight parking is not allowed. Closing times follow the last film showing, so check before a late dinner.`,
        ],
      },
      {
        h: 'Halal Status at the Beacon Restaurant',
        p: [
          `The Beacon restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may name other East Sussex branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Eastbourne restaurant. Staff on 01323 430649 can also answer any questions before you visit The Beacon.`,
        ],
      },
      {
        h: 'Eastbourne Opening Times From Monday to Sunday',
        p: [
          `The Beacon branch opens at 11am every day of the week in Eastbourne. Monday, Tuesday and Saturday close at 10pm, and Wednesday to Friday at 10:30pm.`,
          `Sunday is the shortest day, with doors closing at 6pm in the evening. We checked these Beacon hours in November 2026, so confirm holidays online first.`,
        ],
      },
      {
        h: 'Phone Number for the Beacon Team',
        p: [
          `Call 01323 430649 to reach staff at Unit R03 in The Beacon. That number is listed on the official Nando's page for the Eastbourne branch.`,
          `Beacon staff can explain allergens in detail, as recipes and suppliers sometimes change. Car park questions go to the ReFlex team on 01323 643431, says the centre.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Eastbourne",
        p: [
          `[Brighton Marina](/locations/brighton-marina/) on The Waterfront is about 17.1 miles away in a straight line. Brighton London Road sits roughly 18.8 miles west of The Beacon.`,
          `Brighton Duke Street in the city centre is about 19.0 miles away. Hove at Goldstone Retail Park on Old Shoreham Road lies around 20.5 miles from Eastbourne.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does parking cost at The Beacon Eastbourne?',
        a: `We could not find current tariffs for The Beacon car park in our search. The centre uses a ticketless system, and drivers pay by registration on exit. A free account with the operator offers cheaper rates, according to The Beacon. Blue Badge holders receive no parking concessions at this car park.`,
      },
      {
        q: 'Is the Eastbourne restaurant near the train station?',
        a: `Nando's says the restaurant sits close to Eastbourne railway station on its official page. It also places the unit opposite the Cineworld cinema at The Beacon. We could not confirm the walking time, so use a map app on arrival. Check National Rail Enquiries for current services into Eastbourne before travelling.`,
      },
      {
        q: 'What time does the Eastbourne branch close on Sunday?',
        a: `The Nando's Eastbourne branch closes at 6pm on Sunday, after an 11am opening. Monday, Tuesday and Saturday stay open until 10pm at The Beacon in Eastbourne. Wednesday to Friday run latest of all, closing at 10:30pm each night. Check the official Nando's page before bank holidays, when Beacon hours may change.`,
      },
    ],
  },

  eastleigh: {
    h1: "Nando's Eastleigh | Address, Opening Times and Directions",
    title: "Nando's Eastleigh | Address, Opening Times and Directions",
    keyword: "Nando's Eastleigh",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/eastleigh',
      'https://www.eastleigh.gov.uk/parking,-travel-roads/parking/car-park-locations-charges.aspx',
      'https://www.eastleigh.gov.uk/media/1855/towncentreaccessmap.pdf',
      'https://www.swanshopping.com/visitor-information/car-park',
    ],
    intro: `The Swan Centre on Wells Place is a shopping centre in Eastleigh, Hampshire. This Nando's Eastleigh guide covers the unit address, opening hours and parking. It also explains evening parking, trains, buses and nearby Southampton branches. Sunday closes at 7pm here, earlier than every other day of the week.`,
    sections: [
      {
        h: "Where Is Nando's Eastleigh? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit L8 at the Swan Centre on Wells Place, Eastleigh. Use the postcode SO50 5SF when planning your trip to the shopping centre.`,
          `The council says the car park entrance sits off the Southampton Road roundabout. The street map above shows Wells Place and the town centre streets nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit L8, Swan Centre, Wells Place, Eastleigh'],
            ['Postcode', 'SO50 5SF'],
            ['Phone', '023 8061 7732'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at the Swan Centre',
        p: [
          `Swan Centre collection orders run through the Nando's app and official website. Pick the Wells Place restaurant to see which collection times are open today.`,
          `Delivery apps may cover homes across Eastleigh, with fees set by each postcode. Compare dishes on our [Nando's price and kcal guide for Eastleigh](/) page first.`,
        ],
      },
      {
        h: 'Train Travel to Eastleigh Town Centre',
        p: [
          `Our search did not confirm a walking time from Eastleigh station to Wells Place. Eastleigh Borough Council publishes a town centre access map that may help.`,
          `Check National Rail Enquiries for Eastleigh train times before you travel today. A map app can then show the walking route into the Swan Centre.`,
        ],
      },
      {
        h: 'Bus Travel to the Swan Centre in Eastleigh',
        p: [
          `We found no bus stop or route details for the Swan Centre restaurant. The council town centre access map may show nearby stops and walking links.`,
          `Use Traveline South East with the postcode SO50 5SF to plan your journey. Check evening times before a Sunday visit, since the branch shuts at 7pm.`,
        ],
      },
      {
        h: 'Driving to Wells Place and Southampton Road',
        p: [
          `Drivers can enter SO50 5SF to reach the Swan Centre on Wells Place. The car park entrance is off the roundabout where Southampton Road meets Wells Place.`,
          `Shopping trips can make the town centre busier on Saturdays in Eastleigh. Allow extra minutes if you have a Swan Centre collection slot booked.`,
        ],
      },
      {
        h: 'Swan Centre Car Park Charges and Free Evenings',
        p: [
          `Nando's says diners can pay to park in the Swan Centre car park. The council owns the two car park sites there, with over 700 spaces.`,
          `Eastleigh Borough Council says parking there is free from 6pm to 7am. Daytime tariffs vary between sources, so check the council website before you park.`,
        ],
      },
      {
        h: 'Halal Status at the Swan Centre Restaurant',
        p: [
          `The Swan Centre restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may include other Hampshire branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the Eastleigh restaurant. Staff on 023 8061 7732 can also help with questions before your visit.`,
        ],
      },
      {
        h: 'Eastleigh Opening Times Through the Week',
        p: [
          `The Swan Centre branch opens from 11:30am to 10pm on Monday and Tuesday. From Wednesday to Friday it keeps the same start and closes at 10:30pm.`,
          `Saturday runs until 10pm, while Sunday finishes earlier at 7pm in Eastleigh. We checked these Wells Place hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Swan Centre Team',
        p: [
          `Ring 023 8061 7732 to reach the team at Unit L8, Swan Centre. The number appears on the official Nando's page for the Eastleigh branch.`,
          `Swan Centre staff can explain allergens, since recipes and suppliers can change. Keep your order details handy when calling about a Hampshire collection order from Eastleigh.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Eastleigh",
        p: [
          `[Southampton Guildhall](/locations/southampton-guildhall/) is about 4.6 miles away in a straight line. Southampton Wq Shopping on the West Quay food terrace sits roughly 5.0 miles away.`,
          `Southampton Wq Leisure, also at West Quay, is about 5.0 miles from Wells Place. Winchester on its High Street lies around 6.8 miles from the Swan Centre.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Swan Centre in Eastleigh?',
        a: `Eastleigh Borough Council says the Swan Centre car park is free from 6pm to 7am. Daytime parking is charged, and Nando's notes that diners pay to park there. Sources give different daytime prices, so check the council page before visiting. The car park offers more than 700 spaces across two council sites.`,
      },
      {
        q: 'Where is the car park entrance for the Swan Centre?',
        a: `The council says the entrance sits directly off the roundabout on Southampton Road. That roundabout marks the junction of Southampton Road and Wells Place. Enter SO50 5SF in a sat nav to reach the Swan Centre on Wells Place. Follow the car park signs as you approach the town centre streets.`,
      },
      {
        q: 'What time does the Eastleigh branch close on Sunday?',
        a: `The Nando's Eastleigh branch closes at 7pm on Sunday after an 11:30am opening. Monday, Tuesday and Saturday run later in Eastleigh, with doors closing at 10pm. Wednesday to Friday stay open longest at the Swan Centre, until 10:30pm. Check the official Nando's page before bank holidays, when Swan Centre hours may change.`,
      },
    ],
  },

  edgware: {
    h1: "Nando's Edgware | Address, Opening Times and Directions",
    title: "Nando's Edgware | Address, Opening Times and Directions",
    keyword: "Nando's Edgware",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/eat/restaurants/edgware',
      'https://tfl.gov.uk/bus/stop/490000070G/edgware-station',
      'https://tripaligner.com/countries/united-kingdom-34/destinations/london-38198/places/nando-s-edgware-2001513',
    ],
    intro: `Station Road runs through Edgware town centre, a short walk from the tube. This Nando's Edgware guide covers the address, opening hours and travel links. It also explains bus routes, parking options and four nearby north London branches. Every day opens at 11am, and Thursday and Friday run until 11pm.`,
    sections: [
      {
        h: "Where Is Nando's Edgware? Address, Postcode and Map",
        p: [
          `The restaurant stands at 137 to 139 Station Road in Edgware, north London. Use the postcode HA8 7JG when searching for the Station Road entrance.`,
          `One listing has shown this branch as closed for a refurbishment, so check first. The street map above shows Station Road and the streets around Edgware station.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '137 to 139 Station Road, Edgware, London'],
            ['Postcode', 'HA8 7JG'],
            ['Phone', '020 8952 3400'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Station Road in Edgware',
        p: [
          `Station Road collection orders can be placed through the Nando's app or website. Choose the Edgware restaurant to check which collection slots are still open.`,
          `Delivery apps may reach homes around Edgware, with fees based on your postcode. Browse our [Nando's menu and price list for HA8](/) page before ordering online.`,
        ],
      },
      {
        h: 'Edgware and Mill Hill Broadway Stations Nearby',
        p: [
          `Nando's says the branch is a short walk from Edgware tube station. Edgware sits at the end of a Northern line branch in north London.`,
          `Nando's also names Mill Hill Broadway station as being within walking distance. Check TfL and National Rail Enquiries for current services before you travel to Edgware.`,
        ],
      },
      {
        h: 'Bus Routes at Edgware Station',
        p: [
          `TfL lists routes including 32, 79, 107, 142, 186, 204 and 221 at Edgware Station. Route 251 and the N5 night bus also serve stops around the station.`,
          `One Edgware stop has shown a construction works notice, so check for disruption. Use TfL live arrivals for current times before heading to Station Road.`,
        ],
      },
      {
        h: 'Driving to Station Road in Edgware',
        p: [
          `Drivers can enter HA8 7JG to reach Station Road in the town centre. Edgware falls within the London ULEZ, so check your vehicle with TfL first.`,
          `Station Road can get busy around the tube and bus stations at peak times. Allow extra minutes if you have an Edgware collection slot booked tonight.`,
        ],
      },
      {
        h: 'Parking Options Near Station Road',
        p: [
          `We found no official Nando's car park for the Edgware branch in our search. Booking sites list private spaces around HA8, but distances and prices vary.`,
          `Read street signs carefully, as controlled zones may apply near the station. Barnet Council publishes local parking rules and car park details on its website.`,
        ],
      },
      {
        h: 'Halal Status at the Station Road Restaurant',
        p: [
          `The Station Road restaurant is not on the halal list kept on this site. Nando's keeps a longer official list, which may name other north London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Edgware restaurant. Staff on 020 8952 3400 can also answer questions before you set off.`,
        ],
      },
      {
        h: 'Edgware Opening Times Across the Week',
        p: [
          `Station Road opens at 11am and closes at 10:30pm from Monday to Wednesday. Thursday and Friday keep the 11am start and stay open until 11pm.`,
          `Saturday and Sunday both run from 11am to 10:30pm in Edgware each week. We checked these Station Road hours in November 2026, so confirm refurb news online.`,
        ],
      },
      {
        h: 'Phone Number for the Edgware Team',
        p: [
          `Call 020 8952 3400 to reach staff at 137 to 139 Station Road. Calling ahead is sensible while one listing still mentions a refurbishment closure.`,
          `Edgware staff can explain allergens in detail, since recipes and suppliers sometimes change. Keep your order reference ready when phoning about a Station Road collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Edgware",
        p: [
          `[Stanmore](/locations/stanmore/) on The Broadway is about 1.5 miles away in a straight line. Colindale on Capitol Way also sits roughly 1.5 miles from Station Road.`,
          `Kingsbury at Kingsbury Circle is about 2.0 miles from the Edgware restaurant. Borehamwood on Shenley Road, over the border in Hertfordshire, lies around 2.9 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Edgware restaurant open or closed for refurbishment?',
        a: `One listing has shown the Edgware branch as closed for a refurbishment. Other listings show normal hours, so the current status is unclear to us. Call 020 8952 3400 or check the official Nando's page before travelling. The hours shown on this page were last checked in November 2026 by us.`,
      },
      {
        q: 'Which buses stop near the Edgware restaurant?',
        a: `TfL lists many routes at Edgware Station, including the 32, 107, 186 and 204. Routes 79, 142, 221 and 251 also appear in TfL listings for that stop. The N5 night bus also appears among the routes serving Edgware Station. Check TfL live arrivals for disruption before you head to Station Road.`,
      },
      {
        q: 'What time does the Edgware branch close on Thursday?',
        a: `The Nando's Edgware branch closes at 11pm on Thursday, as it does on Friday. Both days open at 11am, matching the start time for the whole week. Every other day of the week closes earlier at 10:30pm on Station Road. Check the official page before bank holidays, since Edgware hours can change.`,
      },
    ],
  },

  'edinburgh-chambers-street': {
    h1: "Nando's Edinburgh Chambers Street | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Chambers Street | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Chambers Street",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-chambers-street',
      'https://www.euansguide.com/venues/nando-s-edinburgh-32a',
      'https://www.rateyournandos.com/restaurant/edinburgh-chambers-street/review-1',
    ],
    intro: `Chambers Street sits in Edinburgh's Old Town, facing the National Museum of Scotland. This Nando's Edinburgh Chambers Street guide covers the address, opening hours and parking. It also explains the Waverley walk, local buses and nearby Edinburgh branches. Doors open at 11:30am daily, and both weekend days close at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Chambers Street? Address, Postcode and Map",
        p: [
          `The restaurant sits at 32A Chambers Street in the Old Town of Edinburgh. Use the postcode EH1 1JB when searching for the Chambers Street entrance.`,
          `An older review says the entrance sits on the corner, not under the logo. The street map above shows Chambers Street and the museum opposite the restaurant.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '32A Chambers Street, Edinburgh'],
            ['Postcode', 'EH1 1JB'],
            ['Phone', '0131 220 0710'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Chambers Street',
        p: [
          `Chambers Street collection orders run through the Nando's app and official website. Pick the Old Town restaurant to see which collection times remain open today.`,
          `Delivery apps may reach homes and student flats across Edinburgh, with postcode fees. See our [Nando's menu and calories for Old Town diners](/) page before you order.`,
        ],
      },
      {
        h: 'Walking From Edinburgh Waverley to Chambers Street',
        p: [
          `A 2013 review put Edinburgh Waverley station about half a mile from the restaurant. That makes the station a manageable walk for most visitors arriving by train.`,
          `A map app will show the most direct walking route from Waverley. Check ScotRail or National Rail Enquiries for current Edinburgh train times first.`,
        ],
      },
      {
        h: 'Bus Travel to Chambers Street in the Old Town',
        p: [
          `One 2013 reviewer took a bus to Princes Street, then walked about half a mile. Fares and routes may have changed since then, so treat that as background only.`,
          `We could not confirm current routes stopping closest to Chambers Street. Check Lothian Buses or Traveline Scotland for live times before you set off.`,
        ],
      },
      {
        h: 'Driving Into Edinburgh Old Town for Chambers Street',
        p: [
          `Drivers can enter EH1 1JB to reach Chambers Street in central Edinburgh. Edinburgh runs a Low Emission Zone, so check your vehicle before driving in.`,
          `City centre traffic and limited parking can make public transport the easier choice. Allow extra time if you have an Old Town collection slot booked tonight.`,
        ],
      },
      {
        h: 'Street Parking Around Chambers Street',
        p: [
          `A 2013 review found street parking on Chambers Street close to the restaurant. It noted charges and a four hour limit during the day from Monday to Saturday.`,
          `Those details are old, so read the current signs and machines carefully. The City of Edinburgh Council publishes current parking charges on its website.`,
        ],
      },
      {
        h: 'Halal Status at the Chambers Street Restaurant',
        p: [
          `The Chambers Street restaurant is not part of the halal list on this site. Nando's keeps a longer official list that may include other Edinburgh branches too.`,
          `Check nandos.co.uk/halal to confirm the current position for the Old Town restaurant. Staff on 0131 220 0710 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Edinburgh Chambers Street Opening Times by Day',
        p: [
          `Chambers Street opens from 11:30am to 10pm on Monday and Tuesday each week in Edinburgh. Wednesday to Friday keep the 11:30am start and close at 10:30pm instead.`,
          `Saturday and Sunday both run from 11:30am to 10pm opposite the museum. We checked these Old Town hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Chambers Street Team',
        p: [
          `Ring 0131 220 0710 to reach the restaurant team at 32A Chambers Street. That number appears on the official Nando's page for this Old Town branch.`,
          `Chambers Street staff can explain allergens, as recipes and suppliers can change. Keep your order details close when calling about an Edinburgh city centre collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Chambers Street",
        p: [
          `[Edinburgh Lothian Road](/locations/edinburgh-lothian-road/) is about 0.6 miles away in a straight line. Edinburgh Omni Centre on Greenside Place sits roughly 0.7 miles from Chambers Street.`,
          `Edinburgh Fountain Park on Dundee Street is about 1.0 miles from the restaurant. Edinburgh Craigleith at the retail park lies around 2.2 miles from the Old Town.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is the entrance to the Chambers Street restaurant?',
        a: `A 2013 review warned that the real entrance sits on the corner of the building. It said the door beneath the red Nando's logo was not the way in. That advice is old, so look for signs when you arrive. The restaurant faces the National Museum of Scotland on Chambers Street.`,
      },
      {
        q: 'How far is Chambers Street from Waverley station?',
        a: `One older review measured the walk from Waverley at roughly half a mile. That distance suits most visitors who are happy to walk through the Old Town. A map app will show the most direct route to Chambers Street. Check ScotRail for current train times before you travel into Edinburgh city centre.`,
      },
      {
        q: 'What are the weekend hours at Edinburgh Chambers Street?',
        a: `The Nando's Edinburgh Chambers Street branch opens 11:30am to 10pm on Saturday and Sunday. Monday and Tuesday follow the same hours at the restaurant opposite the museum. Wednesday to Friday close later, at 10:30pm, after the usual 11:30am start. Check the official page before Scottish holidays, when Old Town hours may change.`,
      },
    ],
  },

  'edinburgh-craigleith': {
    h1: "Nando's Edinburgh Craigleith | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Craigleith | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Craigleith",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-craigleith',
      'https://www.nandos.co.uk/explore/blog/new-opening-craigleith',
      'https://bustimes.org/stops/6200204235',
      'https://bustimes.org/services/13-craigleith-retail-park-blackhall-west-end-bro-2',
    ],
    intro: `Craigleith Retail Park on South Groathill Avenue is a shopping park in Edinburgh. This Nando's Edinburgh Craigleith guide covers the unit address, opening hours and parking. It also lists the buses that stop in or near the park. Every day opens at 11:30am, and weekend evenings close at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Craigleith? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 11 on South Groathill Avenue at Craigleith Retail Park. Use the postcode EH4 2LN to reach the retail park by car.`,
          `A bus stop listing places one park stop on Groathill Road South near Sainsbury's. The street map above shows the retail park and the roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 11, South Groathill Avenue, Craigleith Retail Park, Edinburgh'],
            ['Postcode', 'EH4 2LN'],
            ['Phone', '0131 380 4725'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Craigleith Retail Park',
        p: [
          `Craigleith collection orders can be placed through the Nando's app or official website. Choose the South Groathill Avenue restaurant to see collection slots open today.`,
          `Delivery apps may cover homes around Craigleith and Blackhall, with fees set by postcode. Check our [Nando's menu costs for EH4 diners](/) page before you place an order.`,
        ],
      },
      {
        h: 'Rail Links and Getting to Craigleith Without a Car',
        p: [
          `We could not confirm a walking route from any railway station to Craigleith. Rail visitors arriving at Edinburgh Waverley may continue by bus to the park.`,
          `Route 13 links Craigleith Retail Park with the West End, says a timetable site. Check ScotRail and Lothian Buses for current times before planning your trip.`,
        ],
      },
      {
        h: 'Bus Routes Serving Craigleith Retail Park',
        p: [
          `Nando's says routes 13 and 38 stop inside Craigleith Retail Park itself. Routes 24, 37 and 113 stop nearby, according to the same Nando's page.`,
          `A timetable site lists the 38 at Craigleith Retail Park Stop 1 near Sainsbury's. Check Lothian Buses for current times before an evening meal at the park.`,
        ],
      },
      {
        h: 'Driving to South Groathill Avenue in Craigleith',
        p: [
          `Drivers can enter EH4 2LN to reach Craigleith Retail Park on South Groathill Avenue. Edinburgh's Low Emission Zone covers the city centre, so check your route there.`,
          `Weekend shopping can make the retail park car park busier at peak times. Allow extra minutes if you have a Craigleith collection slot booked.`,
        ],
      },
      {
        h: 'Free Three Hour Parking at Craigleith',
        p: [
          `Nando's says the retail park car park is free for up to three hours. That allowance suits a relaxed meal combined with some shopping nearby.`,
          `Longer stays may lead to charges, so read the signs when you arrive. Blue Badge holders should look for marked bays close to the restaurant units.`,
        ],
      },
      {
        h: 'Halal Status at the Craigleith Restaurant',
        p: [
          `The Craigleith restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list, which may name other Lothian branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Craigleith restaurant. Staff on 0131 380 4725 can also answer questions before you travel to the park.`,
        ],
      },
      {
        h: 'Edinburgh Craigleith Opening Times Through the Week',
        p: [
          `Craigleith opens from 11:30am to 10pm on Monday and Tuesday at the retail park. Wednesday to Friday open at that time in Craigleith and close at 10:30pm.`,
          `Saturday and Sunday both trade from 11:30am until 10pm at Craigleith. We checked these South Groathill Avenue hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Craigleith Team',
        p: [
          `Call 0131 380 4725 to reach staff at Unit 11, Craigleith Retail Park. That number is listed on the official Nando's page for this Edinburgh branch.`,
          `Craigleith staff can explain allergens in detail, since recipes and suppliers sometimes change. Have your order reference ready when calling about an EH4 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Craigleith",
        p: [
          `[Edinburgh Fountain Park](/locations/edinburgh-fountain-park/) on Dundee Street is about 1.6 miles away in a straight line. Edinburgh Lothian Road sits roughly 1.7 miles from Craigleith Retail Park.`,
          `Edinburgh Chambers Street in the Old Town is about 2.2 miles away. Edinburgh Omni Centre on Greenside Place also lies around 2.2 miles from here.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Craigleith Retail Park?',
        a: `Nando's says the Craigleith Retail Park car park is free for up to three hours. That should cover a meal and a short shopping trip for most visitors. Read the signs on arrival, since rules for longer stays may differ. Buses also stop inside the park if you prefer not to drive.`,
      },
      {
        q: 'Which buses stop at Craigleith Retail Park?',
        a: `Nando's says routes 13 and 38 stop inside the retail park. It adds that routes 24, 37 and 113 all stop close by. A timetable site places the 38 at a stop near Sainsbury's on Groathill Road South. Check Lothian Buses for current times and routes before you travel to Craigleith.`,
      },
      {
        q: 'Is the Edinburgh Craigleith branch open late on Sunday?',
        a: `The Nando's Edinburgh Craigleith branch stays open until 10pm on Sunday evenings. Sunday opens at 11:30am, the same start time as the rest of the week. Wednesday to Friday close half an hour later at the retail park, at 10:30pm. Check the official page before Scottish holidays, when Craigleith hours may change.`,
      },
    ],
  },

  'edinburgh-fort-kinnaird': {
    h1: "Nando's Edinburgh Fort Kinnaird | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Fort Kinnaird | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Fort Kinnaird",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/eat/restaurants/edinburgh-fort-kinnaird',
      'https://fortkinnaird.com/faqs',
      'https://www.edinburgh.gov.uk/directory-record/1114133/newcraighall-park-and-ride',
    ],
    intro: `Fort Kinnaird Retail Park on Newcraighall Road offers shops, restaurants and free parking. This Nando's Edinburgh Fort Kinnaird guide covers the address, opening hours and parking. It also explains the station walk, bus routes and nearby city branches. Every day opens at 11:30am here, with Sunday closing at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Fort Kinnaird? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit B at Fort Kinnaird Retail Park on Newcraighall Road. Use the postcode EH15 3RD when planning a trip to the retail park.`,
          `Fort Kinnaird says its car parks hold about 2,600 free spaces for visitors. The street map above shows Newcraighall Road and the roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit B, Fort Kinnaird Retail Park, Newcraighall Road, Edinburgh'],
            ['Postcode', 'EH15 3RD'],
            ['Phone', '0131 657 2625'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Fort Kinnaird',
        p: [
          `Fort Kinnaird collection orders run through the Nando's app and official website. Choose the Newcraighall Road restaurant to see which collection times remain today.`,
          `Delivery apps may reach homes across EH15 and nearby areas, with fees set by postcode. Compare dishes on our [Nando's menu with prices for EH15](/) page first.`,
        ],
      },
      {
        h: 'Walking From Newcraighall Station to Fort Kinnaird',
        p: [
          `Nando's says Newcraighall station is about a sixteen minute walk from the restaurant. Fort Kinnaird says trains run to Newcraighall from Haymarket and Waverley stations.`,
          `A map app will show the walking route from the station into the park. Check ScotRail for current Newcraighall train times before you travel out for dinner.`,
        ],
      },
      {
        h: 'Bus Routes to the Fort Kinnaird Stop',
        p: [
          `Nando's says the Fort Kinnaird bus stop is about a three minute walk away. It lists routes 30, 46, 48, 49 and 106 at that stop.`,
          `The retail park also names Prentice Coaches services 108 and 118 as options. Check Lothian Buses or Traveline Scotland for current times before setting off.`,
        ],
      },
      {
        h: 'Driving to Newcraighall Road and Fort Kinnaird',
        p: [
          `Drivers can enter EH15 3RD to reach Fort Kinnaird on Newcraighall Road. Edinburgh's Low Emission Zone covers the city centre, so plan any route through it.`,
          `A separate Newcraighall Park and Ride site sits on Newcraighall Road too. Weekend shopping can fill the retail park, so allow extra time for parking.`,
        ],
      },
      {
        h: 'Free Parking at Fort Kinnaird Retail Park',
        p: [
          `Nando's says the Fort Kinnaird car park is free and open around the clock. The centre FAQ confirms free parking, open 24 hours a day, seven days a week.`,
          `With about 2,600 spaces, finding a bay should be easier outside peak hours. Blue Badge holders should look for marked bays near the restaurant units.`,
        ],
      },
      {
        h: 'Halal Status at the Fort Kinnaird Restaurant',
        p: [
          `The Fort Kinnaird restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may cover other Edinburgh restaurants.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Newcraighall Road restaurant. Staff on 0131 657 2625 can also answer questions before your trip out.`,
        ],
      },
      {
        h: 'Edinburgh Fort Kinnaird Opening Times by Day',
        p: [
          `Fort Kinnaird opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday to Friday keep the 11:30am start and stay open until 10:30pm.`,
          `Saturday and Sunday run from 11:30am to 10pm at the Newcraighall Road park. We checked these Fort Kinnaird hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Fort Kinnaird Team',
        p: [
          `Ring 0131 657 2625 to reach staff at Unit B, Fort Kinnaird Retail Park. That number appears on the official Nando's page for the Fort Kinnaird branch.`,
          `Fort Kinnaird staff can explain allergens, since recipes and suppliers may change. Keep your order details handy when phoning about an EH15 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Fort Kinnaird",
        p: [
          `[Edinburgh Chambers Street](/locations/edinburgh-chambers-street/) is about 3.4 miles away in a straight line. Edinburgh Omni Centre on Greenside Place is also roughly 3.4 miles away.`,
          `Edinburgh Lothian Road is about 4.0 miles from the Newcraighall Road restaurant. Edinburgh Straiton Park on Straiton Mains in Loanhead lies around 4.1 miles from Fort Kinnaird.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Fort Kinnaird?',
        a: `Yes, Fort Kinnaird says parking is free, with about 2,600 spaces across the park. Nando's adds that the car park stays open around the clock. Read the signs on arrival in case rules change at very busy times. Buses and trains also serve the area if you prefer not to drive.`,
      },
      {
        q: 'Which buses go to Fort Kinnaird?',
        a: `Nando's lists routes 30, 46, 48, 49 and 106 at the Fort Kinnaird stop. That stop is roughly three minutes on foot from the restaurant, says Nando's. The retail park also mentions Prentice Coaches routes 108 and 118 serving the park. Check Lothian Buses for live times before you set off for dinner.`,
      },
      {
        q: 'How far is Newcraighall station from the restaurant?',
        a: `Nando's puts Newcraighall station about sixteen minutes on foot from the restaurant. Fort Kinnaird says trains reach Newcraighall station from both Haymarket and Waverley. A short bus ride may suit visitors who prefer not to walk that far. Check ScotRail for current times before you travel out to the retail park.`,
      },
    ],
  },

  'edinburgh-fountain-park': {
    h1: "Nando's Edinburgh Fountain Park | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Fountain Park | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Fountain Park",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/edinburgh-fountain-park',
      'https://www.yourparkingspace.co.uk/edinburgh/fountain-park-parking',
      'https://www.euansguide.com/venues/nandos-edinburgh-7576/reviews/nandos-at-fountainpark-10731',
      'https://www.euansguide.com/venues/nandos-edinburgh-7576/reviews/nandos-as-you-can-expect-6215',
    ],
    intro: `Fountain Park on Dundee Street is a leisure complex in west central Edinburgh. This Nando's Edinburgh Fountain Park guide covers the address, opening hours and parking. It also explains the Haymarket walk, Dundee Street buses and nearby branches. Doors open at 11:30am daily, and Sunday trade ends at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Fountain Park? Address, Postcode and Map",
        p: [
          `The restaurant sits inside the Fountain Park complex on Dundee Street, Edinburgh. Use the postcode EH11 1AF when searching for the complex on a map.`,
          `The complex has its own underground car park, according to a review and parking listings. The street map above shows Dundee Street and the roads around Fountain Park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Fountain Park, Dundee Street, Edinburgh'],
            ['Postcode', 'EH11 1AF'],
            ['Phone', '0131 221 1861'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Fountain Park',
        p: [
          `Fountain Park collection orders can be placed through the Nando's app or website. Pick the Dundee Street restaurant to check which collection slots are open.`,
          `Delivery apps may cover homes across EH11, with fees set by your postcode. Look at our [Nando's dish prices for Dundee Street diners](/) page before ordering.`,
        ],
      },
      {
        h: 'Walking From Haymarket Station to Dundee Street',
        p: [
          `Nando's says Haymarket station is about a fourteen minute walk from the restaurant. A parking site gives a shorter estimate of around ten minutes on foot.`,
          `Allow the longer time if you are walking with children or shopping bags. Check ScotRail for current Haymarket train times before heading to Fountain Park.`,
        ],
      },
      {
        h: 'Dundee Street Bus Routes Near Fountain Park',
        p: [
          `A parking listing names routes 1, 34, 35 and N34 along Dundee Street. Nando's says Princes Street is about fifteen minutes away by bus.`,
          `An older review said routes 1, 34 and 35 pass right by the complex. Check Lothian Buses for current times before an evening meal on Dundee Street.`,
        ],
      },
      {
        h: 'Driving to Dundee Street and Fountain Park',
        p: [
          `Drivers can enter EH11 1AF to reach the Fountain Park complex on Dundee Street. Check whether your route passes through the Edinburgh Low Emission Zone before driving.`,
          `Weekend evenings can make the Fountain Park car park busier than usual. Allow extra minutes if you have a Dundee Street collection slot booked.`,
        ],
      },
      {
        h: 'Underground Parking at the Fountain Park Complex',
        p: [
          `A 2015 review said diners got four free hours with a ticket validated inside Nando's. Without validation, the same review gave a £3.50 charge for four hours.`,
          `Those details are years old, so ask staff about validation when you arrive. A parking site says vehicles cannot stay overnight in the Fountain Park car park.`,
        ],
      },
      {
        h: 'Halal Status at the Fountain Park Restaurant',
        p: [
          `The Fountain Park restaurant does not appear on the halal list on this site. Nando's keeps a longer official list, which may include other Scottish restaurants.`,
          `Check nandos.co.uk/halal to confirm the current position for the Dundee Street restaurant. Staff on 0131 221 1861 can also help with questions before you visit.`,
        ],
      },
      {
        h: 'Edinburgh Fountain Park Opening Times Through the Week',
        p: [
          `Fountain Park opens from 11:30am to 10pm on Monday and Tuesday on Dundee Street. From Wednesday to Friday, the Fountain Park restaurant closes later at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm inside the complex. We checked these Fountain Park hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Fountain Park Team',
        p: [
          `Call 0131 221 1861 to reach the restaurant team at Fountain Park. That number is listed on the official Nando's page for the Dundee Street branch.`,
          `Fountain Park staff can explain allergens, since recipes and suppliers can change. Ask them about car park validation when you call ahead of a visit.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Fountain Park",
        p: [
          `[Edinburgh Lothian Road](/locations/edinburgh-lothian-road/) is about 0.5 miles away in a straight line. Edinburgh Chambers Street in the Old Town sits roughly 1.0 miles from Dundee Street.`,
          `Edinburgh Omni Centre on Greenside Place is about 1.6 miles away. Edinburgh Craigleith at its retail park also lies around 1.6 miles from Fountain Park.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I get free parking at Fountain Park?',
        a: `A 2015 review said Nando's diners could park free for four hours with validation. Tickets had to be validated inside the restaurant for that offer to apply. That information is old, so ask staff whether validation still runs at Fountain Park. Overnight parking is not allowed, according to one parking site listing.`,
      },
      {
        q: 'How far is Fountain Park from Haymarket station?',
        a: `Nando's puts Haymarket station about fourteen minutes on foot from the restaurant. A parking site suggests a quicker walk of roughly ten minutes instead. Buses 1, 34 and 35 also run along Dundee Street, according to listings. Check ScotRail and Lothian Buses for current times before setting off for Dundee Street.`,
      },
      {
        q: 'Is the Edinburgh Fountain Park branch open late on Friday?',
        a: `The Nando's Edinburgh Fountain Park branch stays open until 10:30pm on Friday. Wednesday and Thursday share that later closing time at the Dundee Street restaurant. Every other day of the week closes at 10pm after the usual 11:30am opening. Check the official page before Scottish holidays, when Fountain Park hours may change.`,
      },
    ],
  },

  'edinburgh-lothian-road': {
    h1: "Nando's Edinburgh Lothian Road | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Lothian Road | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Lothian Road",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-lothian-road',
      'https://www.nandos.ie/restaurants/edinburgh-lothian-road',
    ],
    intro: `Lothian Road runs past the Usher Hall, Lyceum and Traverse Theatre in central Edinburgh. This Nando's Edinburgh Lothian Road guide covers the address, opening hours and parking. It also covers walking routes, buses and four nearby city branches. Doors open at 11:30am daily, with weekend closing at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Lothian Road? Address, Postcode and Map",
        p: [
          `The restaurant stands at 71 to 73 Lothian Road in central Edinburgh, Scotland. Use the postcode EH3 9AZ when searching for the Lothian Road entrance.`,
          `Nando's places the branch near the Usher Hall, the Lyceum and the Odeon. The street map above shows Lothian Road, its venues and the nearby streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '71 to 73 Lothian Road, Edinburgh'],
            ['Postcode', 'EH3 9AZ'],
            ['Phone', '0131 221 9260'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Lothian Road',
        p: [
          `Lothian Road collection orders run through the Nando's app and official website. Choose the EH3 restaurant to see which collection times are still free today.`,
          `Delivery apps may cover homes and hotels across central Edinburgh, with postcode fees. Read our [Nando's menu guide for Lothian Road theatre goers](/) page before ordering food.`,
        ],
      },
      {
        h: 'Walking to Lothian Road From the Castle and Stations',
        p: [
          `Nando's says the restaurant is about a twelve minute walk from Edinburgh Castle. That makes it a handy stop after a morning at the castle.`,
          `We could not confirm walking times from Haymarket or Waverley stations for this branch. Use a map app and check ScotRail times before travelling to Lothian Road.`,
        ],
      },
      {
        h: 'Buses and Trams Around Lothian Road',
        p: [
          `Our search found no bus or tram stop details for the Lothian Road branch. Lothian Road is a central route, so many city buses may pass nearby.`,
          `Use the Lothian Buses or Edinburgh Trams journey planners with postcode EH3 9AZ. Check late evening times if you plan dinner after a show nearby.`,
        ],
      },
      {
        h: 'Driving to Lothian Road in Central Edinburgh',
        p: [
          `Drivers can enter EH3 9AZ to reach Lothian Road in central Edinburgh. Edinburgh enforces a city centre Low Emission Zone, so check your vehicle first.`,
          `Show nights at nearby venues can make central traffic slower in the evening. Allow extra minutes if you have a Lothian Road collection slot booked tonight.`,
        ],
      },
      {
        h: 'Castle Terrace and Capital Square Car Parks',
        p: [
          `Nando's points drivers to the NCP car park on Castle Terrace nearby. Q-Park Capital Square is named as another nearby option for Lothian Road visitors.`,
          `We could not confirm current charges at either car park in our search. Check the operator websites for tariffs and opening hours before you drive in.`,
        ],
      },
      {
        h: 'Halal Status at the Lothian Road Restaurant',
        p: [
          `The Lothian Road restaurant is not part of the halal list kept on this site. Nando's keeps a longer official list that may name other central Edinburgh branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the EH3 restaurant. Staff on 0131 221 9260 can also answer any questions before you visit.`,
        ],
      },
      {
        h: 'Edinburgh Lothian Road Opening Times by Day',
        p: [
          `Lothian Road opens from 11:30am to 10pm on Monday and Tuesday in Edinburgh. Wednesday, Thursday and Friday share the same start and close at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm near the Usher Hall. We checked these Lothian Road hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Lothian Road Team',
        p: [
          `Ring 0131 221 9260 to reach the restaurant team at 71 to 73 Lothian Road. That number appears on the official Nando's page for this central branch.`,
          `Lothian Road staff can explain allergens, as recipes and suppliers can change. Have your order reference ready when calling about an EH3 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Lothian Road",
        p: [
          `[Edinburgh Fountain Park](/locations/edinburgh-fountain-park/) is about 0.5 miles away in a straight line. Edinburgh Chambers Street in the Old Town sits roughly 0.6 miles from Lothian Road.`,
          `Edinburgh Omni Centre on Greenside Place is about 1.0 miles from the restaurant. Edinburgh Craigleith at the retail park lies around 1.7 miles from Lothian Road.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park near Lothian Road in Edinburgh?',
        a: `Nando's suggests the NCP car park on Castle Terrace for Lothian Road visitors. Q-Park Capital Square is listed as a second nearby option for drivers. We could not confirm prices, so check each operator before you drive in. The Low Emission Zone may also affect older vehicles in the city centre.`,
      },
      {
        q: 'Is Lothian Road near Edinburgh Castle?',
        a: `Nando's says the restaurant is roughly twelve minutes on foot from Edinburgh Castle. It also lists the Usher Hall, the Lyceum and the Traverse Theatre nearby. That makes the branch a practical choice before or after a show. Use a map app for the quickest walking route from the castle.`,
      },
      {
        q: 'What time does the Edinburgh Lothian Road branch close on Saturday?',
        a: `The Nando's Edinburgh Lothian Road branch closes at 10pm on Saturday evenings. Saturday opens at 11:30am, matching the start time for every day. Wednesday to Friday stay open half an hour longer, until 10:30pm on Lothian Road. Check the official page before Scottish holidays, when Lothian Road hours may change.`,
      },
    ],
  },

  'edinburgh-ocean-terminal': {
    h1: "Nando's Edinburgh Ocean Terminal | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Ocean Terminal | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Ocean Terminal",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-ocean-terminal',
      'https://edinburghtrams.com/stop/ocean-terminal',
      'https://www.royalyachtbritannia.co.uk/find-us/',
    ],
    intro: `Ocean Terminal is a shopping centre on Ocean Drive in Leith, north Edinburgh. This Nando's Edinburgh Ocean Terminal guide covers the address, opening hours and parking. It also explains the tram stop, bus routes and nearby city branches. Doors open at 11:30am each day, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Ocean Terminal? Address, Postcode and Map",
        p: [
          `The restaurant sits on the second floor of Ocean Terminal Shopping Centre, Ocean Drive. Use the postcode EH6 6JJ when searching for the centre on a map.`,
          `Nando's says the restaurant sits close to the Vue cinema inside the centre. The street map above shows Ocean Drive and the waterfront roads nearby.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '2nd Floor, Ocean Terminal Shopping Centre, Ocean Drive, Edinburgh'],
            ['Postcode', 'EH6 6JJ'],
            ['Phone', '0131 553 5737'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Ocean Terminal',
        p: [
          `Ocean Terminal collection orders can be placed through the Nando's app or website. Pick the Ocean Drive restaurant to check which collection slots are open.`,
          `Delivery apps may cover homes around Leith, with fees set by your postcode. Try our [Nando's price and calorie list for Leith](/) page before ordering dinner.`,
        ],
      },
      {
        h: 'Tram Travel to the Ocean Terminal Stop',
        p: [
          `Nando's suggests taking the tram and getting off at the Ocean Terminal stop. Edinburgh Trams lists the stop on the Newhaven line, with services into the city.`,
          `Trams also continue through the city centre toward Edinburgh Airport, says the operator. Check Edinburgh Trams for current times and any service changes before you travel.`,
        ],
      },
      {
        h: 'Bus Routes Serving Ocean Terminal in Leith',
        p: [
          `Nando's lists bus routes 10, 34, 35, 36 and 200 for Ocean Terminal. Other sources also mention route 11 and an airport bus serving the centre.`,
          `Edinburgh Waverley is about a nineteen minute drive away, according to Nando's. Check Lothian Buses for live times and diversions before heading to Ocean Drive.`,
        ],
      },
      {
        h: 'Driving to Ocean Drive in Leith',
        p: [
          `Drivers can enter EH6 6JJ to reach Ocean Terminal on Ocean Drive in Leith. The centre's multi storey car park has a two metre height restriction.`,
          `Taller vans and roof boxes may not fit, so plan another option first. Allow extra minutes if you have an Ocean Terminal collection slot booked.`,
        ],
      },
      {
        h: 'Free Parking at Ocean Terminal Shopping Centre',
        p: [
          `Nando's says parking at the shopping centre is free for visitors. Edinburgh Trams says the centre offers more than 1,600 free car parking spaces.`,
          `The multi storey car park has a two metre height limit, says Royal Yacht Britannia. Read the signs on arrival for any time limits that may apply.`,
        ],
      },
      {
        h: 'Halal Status at the Ocean Terminal Restaurant',
        p: [
          `The Ocean Terminal restaurant does not appear on the halal list on this site. Nando's keeps a longer official list, which may name other branches across Edinburgh.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Leith restaurant. Staff on 0131 553 5737 can also answer questions before you travel to Leith.`,
        ],
      },
      {
        h: 'Edinburgh Ocean Terminal Opening Times by Day',
        p: [
          `Ocean Terminal opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday to Friday keep that start and close half an hour later, at 10:30pm.`,
          `Saturday and Sunday run from 11:30am to 10pm on the second floor. We checked these Ocean Terminal hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Ocean Terminal Team',
        p: [
          `Call 0131 553 5737 to reach the team on the second floor of Ocean Terminal. That number is listed on the official Nando's page for the Leith branch.`,
          `Ocean Terminal staff can explain allergens, since recipes and suppliers can change. Keep your order details ready when phoning about an EH6 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Ocean Terminal",
        p: [
          `[Edinburgh Omni Centre](/locations/edinburgh-omni-centre/) is about 1.7 miles away in a straight line. Edinburgh Chambers Street in the Old Town sits roughly 2.4 miles from Ocean Terminal.`,
          `Edinburgh Lothian Road is about 2.6 miles from the Leith restaurant on Ocean Drive. Edinburgh Craigleith at its retail park lies around 3.0 miles from Ocean Drive.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Ocean Terminal?',
        a: `Yes, Nando's says parking at the Ocean Terminal shopping centre is free for visitors. Edinburgh Trams describes more than 1,600 free spaces at the shopping centre. The multi storey has a two metre height restriction for taller vehicles. Check the signs on arrival in case any time limits apply that day.`,
      },
      {
        q: 'Can I take the tram to Ocean Terminal?',
        a: `Yes, Nando's suggests the tram, with Ocean Terminal as the stop to use. The stop is on the Newhaven line, which also serves the city centre. One older page mentioned tram disruption, so check service updates before travelling. Buses 10, 34, 35, 36 and 200 offer another way to arrive.`,
      },
      {
        q: 'Where is Nando\'s inside Ocean Terminal?',
        a: `The Nando's Edinburgh Ocean Terminal restaurant is on the second floor of the centre. Nando's says it sits close to the Vue cinema in the same building. Centre signs and directories can help you find the right floor quickly. The restaurant opens at 11:30am every day of the week in Leith.`,
      },
    ],
  },

  'edinburgh-omni-centre': {
    h1: "Nando's Edinburgh Omni Centre | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Omni Centre | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Omni Centre",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-omni-centre',
      'https://omniedinburgh.co.uk/getting-here-parking',
      'https://www.yourparkingspace.co.uk/edinburgh/venues/omni-centre-edinburgh-parking',
    ],
    intro: `The Omni Centre on Greenside Place is a leisure complex in central Edinburgh. This Nando's Edinburgh Omni Centre guide covers the address, opening hours and parking. It also explains the tram stop, Waverley walk and nearby city branches. Every day starts at 11:30am here, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Omni Centre? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at the Omni Centre on Greenside Place, Edinburgh. Use the postcode EH1 3AA when searching for the Omni Centre on a map.`,
          `Nando's says Picardy Place tram stop sits just opposite the centre. The street map above shows Greenside Place and the streets around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Omni Centre, Greenside Place, Edinburgh'],
            ['Postcode', 'EH1 3AA'],
            ['Phone', '0131 557 3024'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at the Omni Centre',
        p: [
          `Omni Centre collection orders run through the Nando's app and official website. Choose the Greenside Place restaurant to see which collection times remain open today.`,
          `Delivery apps may reach homes across central Edinburgh, with fees set by postcode. Check our [Nando's menu prices for Greenside Place visitors](/) page before ordering tonight.`,
        ],
      },
      {
        h: 'Walking From Edinburgh Waverley to the Omni Centre',
        p: [
          `Nando's says Edinburgh Waverley station is about a nine minute walk away. Other sources give shorter estimates of between five and eight minutes on foot.`,
          `Allow the full nine minutes if you are carrying bags or walking slowly. Check ScotRail for current Waverley train times before heading to Greenside Place.`,
        ],
      },
      {
        h: 'Trams and Buses Near Picardy Place',
        p: [
          `Picardy Place tram stop sits just opposite the Omni Centre, according to Nando's. The Omni Centre says many local bus routes serve the surrounding streets.`,
          `It suggests checking routes for Picardy Place, York Place, Leith Street and London Road. Use Lothian Buses or Edinburgh Trams for live times before you travel.`,
        ],
      },
      {
        h: 'Driving to Greenside Place and the Omni Car Park',
        p: [
          `Drivers can enter EH1 3AA to reach the Omni Centre on Greenside Place. The centre once noted a Leith Street closure, with car park access via Greenside Place.`,
          `That notice may be dated, so check current road layouts before you drive. Edinburgh's city centre Low Emission Zone may also affect older vehicles.`,
        ],
      },
      {
        h: 'Q-Park Parking at the Omni Centre',
        p: [
          `Nando's says paid parking is available through Q-Park at the Omni Centre. The centre lists Q-Park opening hours as 6am to 1am, Monday to Sunday.`,
          `A third party listing reports nine Blue Badge bays beneath the centre. Check current Q-Park tariffs online before leaving your car at Greenside Place for a meal.`,
        ],
      },
      {
        h: 'Halal Status at the Greenside Place Restaurant',
        p: [
          `The Greenside Place restaurant is not part of the halal list on this site. Nando's keeps a longer official list that may include other Edinburgh locations.`,
          `Check nandos.co.uk/halal to confirm the current position for the Omni Centre restaurant. Staff on 0131 557 3024 can also answer any questions before you arrive.`,
        ],
      },
      {
        h: 'Edinburgh Omni Centre Opening Times by Day',
        p: [
          `Greenside Place opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday to Friday keep that opening time but close later, at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm at the Omni Centre. We checked these Greenside Place hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Omni Centre Team',
        p: [
          `Ring 0131 557 3024 to reach the team at Unit 2, Omni Centre. That number appears on the official Nando's page for the Greenside Place branch.`,
          `Omni Centre staff can explain allergens, as recipes and suppliers sometimes change. Keep your order details handy when calling about an EH1 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near the Omni Centre",
        p: [
          `[Edinburgh Chambers Street](/locations/edinburgh-chambers-street/) is about 0.7 miles away in a straight line. Edinburgh Lothian Road, near the Usher Hall, sits roughly 1.0 miles from Greenside Place.`,
          `Edinburgh Fountain Park on Dundee Street is about 1.6 miles from the Omni Centre. Edinburgh Ocean Terminal in Leith lies around 1.7 miles from the restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which tram stop is nearest to the Omni Centre?',
        a: `Nando's names Picardy Place as the nearest tram stop, just opposite the centre. The Omni Centre website gives the same stop for visitors arriving by tram. Check Edinburgh Trams for current services before you travel across the city. Waverley station is also within a short walk of Greenside Place, says Nando's.`,
      },
      {
        q: 'Where can I park at the Omni Centre?',
        a: `Nando's points drivers to the paid Q-Park car park at the Omni Centre. The centre lists car park opening hours of 6am to 1am on every day. One listing reports nine Blue Badge bays below the building. Check current tariffs on the Q-Park website before you drive into the city.`,
      },
      {
        q: 'Is the Edinburgh Omni Centre branch open late on Thursday?',
        a: `The Nando's Edinburgh Omni Centre branch stays open until 10:30pm on Thursday. Wednesday and Friday share that closing time at the Greenside Place restaurant. Every other day closes at 10pm, and all seven days open at 11:30am. Check the official page before Scottish holidays, when Omni Centre hours may change.`,
      },
    ],
  },

  'edinburgh-straiton-park': {
    h1: "Nando's Edinburgh Straiton Park | Address, Opening Times and Directions",
    title: "Nando's Edinburgh Straiton Park | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh Straiton Park",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-straiton-park',
      'https://www.lothianbuses.com/park-and-ride',
      'https://www.edinburgh.gov.uk/directory-record/1114135/straiton-park-and-ride',
    ],
    intro: `Straiton Retail Park on Straiton Mains sits in Loanhead, just south of Edinburgh. This Nando's Edinburgh Straiton Park guide covers the address, opening hours and parking. It also explains bus stops, driving tips and nearby Edinburgh branches. Every day opens at 11:30am, and Sunday stays open until 10pm here.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh Straiton Park? Address, Postcode and Map",
        p: [
          `The restaurant sits at Straiton Retail Park, 20 Straiton Mains, in Loanhead, Midlothian. Use the postcode EH20 9PW when planning a drive to the retail park.`,
          `Nando's says the retail park offers 1,073 free parking spaces for visitors. The street map above shows Straiton Mains and the roads around the park.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Straiton Retail Park, 20 Straiton Mains, Loanhead'],
            ['Postcode', 'EH20 9PW'],
            ['Phone', '0131 440 0869'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Straiton Retail Park',
        p: [
          `Straiton collection orders run through the Nando's app and the official website. Choose the Loanhead restaurant to see which collection times are open today.`,
          `Delivery apps may cover homes around Loanhead, with fees set by your postcode. Plan ahead with our [Nando's menu prices for Midlothian diners](/) page before ordering tonight.`,
        ],
      },
      {
        h: 'Getting to Straiton Retail Park Without a Car',
        p: [
          `We could not confirm a railway station within walking distance of Straiton Retail Park. Rail visitors to Edinburgh may continue by Lothian bus toward Straiton Parkway.`,
          `Check ScotRail and Lothian Buses together when planning a car free trip. A taxi from the city centre may suit late evening visits to Loanhead.`,
        ],
      },
      {
        h: 'Bus Stops at Straiton Parkway',
        p: [
          `Nando's says routes 37, R4 and R5 stop at Straiton Parkway near the restaurant. Do not confuse that stop with the separate Straiton Park and Ride site.`,
          `Lothian Buses says its services no longer call inside the Park and Ride. Check current Lothian timetables before travelling, since route lists differ between sources.`,
        ],
      },
      {
        h: 'Driving to Straiton Mains in Loanhead',
        p: [
          `Drivers can enter EH20 9PW to reach Straiton Retail Park in Loanhead. The council notes buses stopping on the A701 outside the nearby Park and Ride.`,
          `Weekend shopping trips can make the retail park busier than weekday evenings. Allow extra minutes if you have a Straiton Park collection slot booked tonight.`,
        ],
      },
      {
        h: 'Free Parking at Straiton Retail Park',
        p: [
          `Nando's says Straiton Retail Park has free parking for shoppers and diners. It gives a total of 1,073 free spaces across the retail park.`,
          `We found no published time limit, so check the signs when you arrive at Straiton. Blue Badge holders should look for marked bays near the main entrances.`,
        ],
      },
      {
        h: 'Halal Status at the Straiton Park Restaurant',
        p: [
          `The Straiton Park restaurant is not on the halal list kept on this site. Nando's keeps a longer official list, which may cover branches near Edinburgh.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Loanhead restaurant. Staff on 0131 440 0869 can also answer questions before you set off.`,
        ],
      },
      {
        h: 'Edinburgh Straiton Park Opening Times by Day',
        p: [
          `Straiton Park opens from 11:30am to 10pm on Monday and Tuesday in Loanhead. Wednesday to Friday keep the same opening time and close at 10:30pm.`,
          `Saturday and Sunday run from 11:30am to 10pm at Straiton Mains in Loanhead. We checked these Straiton Park hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Straiton Park Team',
        p: [
          `Call 0131 440 0869 to reach staff at the Straiton Retail Park restaurant. That number appears on the official Nando's page for the Straiton Park branch.`,
          `Straiton staff can explain allergens in detail, as recipes and suppliers sometimes change. Have your order reference ready when calling about an EH20 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Straiton Park",
        p: [
          `[Edinburgh Fort Kinnaird](/locations/edinburgh-fort-kinnaird/) is about 4.1 miles away in a straight line. Edinburgh Fountain Park on Dundee Street sits roughly 4.4 miles from Loanhead.`,
          `Edinburgh Chambers Street in the Old Town is also about 4.4 miles away. Edinburgh Lothian Road, near the Usher Hall, lies around 4.5 miles from the Straiton Mains restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which buses stop near Straiton Retail Park?',
        a: `Nando's says routes 37, R4 and R5 stop at Straiton Parkway for the retail park. Straiton Parkway is separate from the nearby Straiton Park and Ride site. Council and Lothian Buses pages list different routes for that Park and Ride. Check current timetables carefully before you travel out to Loanhead for dinner.`,
      },
      {
        q: 'Is parking free at Straiton Retail Park?',
        a: `Yes, Nando's says the Straiton retail park has free parking for all visitors. It lists 1,073 free spaces, which should help during busy weekend times. We found no published time limit for those spaces in our search. Read any signs on arrival in case parking rules have changed since then.`,
      },
      {
        q: 'Is the Edinburgh Straiton Park branch open late on Friday?',
        a: `The Nando's Edinburgh Straiton Park branch stays open until 10:30pm on Friday evenings. Wednesday and Thursday also close at 10:30pm at the Loanhead restaurant each week. Monday, Tuesday and both weekend days close earlier, at 10pm instead. Check the official Nando's page before Scottish holidays, when Straiton hours may change.`,
      },
    ],
  },

  'edinburgh-the-gyle': {
    h1: "Nando's Edinburgh the Gyle | Address, Opening Times and Directions",
    title: "Nando's Edinburgh the Gyle | Address, Opening Times and Directions",
    keyword: "Nando's Edinburgh the Gyle",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/edinburgh-the-gyle',
      'https://gyleshopping.com/getting-here',
      'https://www.openingtimesin.uk/nandos-gyle-edinburgh',
      'https://www.edinburghnews.scotsman.com/lifestyle/food-and-drink/new-edinburgh-nandos-planned-at-vacant-gyle-shopping-centre-former-frankie-bennys-restaurant-unit-5022771',
    ],
    intro: `The Gyle Shopping Centre on Gyle Avenue sits in South Gyle, west Edinburgh. This Nando's Edinburgh the Gyle guide covers the address, opening hours and parking. It also explains the tram stop, nearby rail stations and bus links. Doors open at 11:30am every day, and Sunday closes at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Edinburgh the Gyle? Address, Postcode and Map",
        p: [
          `The restaurant sits at 11 Gyle Avenue in South Gyle, west Edinburgh, Scotland. Nando's uses the postcode EH12 9JR, while the centre itself lists EH12 9JY.`,
          `Local news reported the unit was formerly a Frankie and Benny's restaurant. The street map above shows Gyle Avenue and the shopping centre around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '11 Gyle Avenue, South Gyle, Edinburgh'],
            ['Postcode', 'EH12 9JR'],
            ['Phone', '0131 380 5217'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at The Gyle',
        p: [
          `Gyle collection orders can be placed through the Nando's app or official website. Choose the Gyle Avenue restaurant to check which collection slots remain today.`,
          `Delivery apps may reach homes and offices around South Gyle, with postcode fees. See our [Nando's food and price guide for EH12](/) page before ordering.`,
        ],
      },
      {
        h: 'Gyle Tram Stop and Nearby Rail Stations',
        p: [
          `The Gyle says its tram stop sits a few yards from the western entrance. Nando's says trams on that route run about every eight minutes.`,
          `The centre also names South Gyle and Edinburgh Park stations for rail visitors. ScotRail has posted diversion notices at South Gyle, so check before travelling.`,
        ],
      },
      {
        h: 'Bus Routes Serving the Gyle Shopping Centre',
        p: [
          `One listing names routes 12, 21, 22, 31, 36 and 70 near the centre. Routes 100, 200 and 400 also appear on that list, with several night buses.`,
          `The Gyle mentions route 300 for visitors coming from Edinburgh Airport. Check Lothian Buses for current routes and times before you set off.`,
        ],
      },
      {
        h: 'Driving to Gyle Avenue in South Gyle',
        p: [
          `Drivers can enter EH12 9JR to reach the Gyle Shopping Centre on Gyle Avenue. If that postcode fails, try the centre's own postcode, EH12 9JY, instead.`,
          `Shopping peaks can make the car parks busier on Saturday afternoons. Allow extra minutes if you have a Gyle Avenue collection slot booked for Saturday.`,
        ],
      },
      {
        h: 'Parking at the Gyle Shopping Centre',
        p: [
          `Nando's says free parking is available at the Gyle Shopping Centre for diners. The Gyle says its car park is intended for Gyle shoppers only.`,
          `We could not confirm any time limit, so read the signs when you arrive. Blue Badge holders should look for marked bays close to the centre entrances.`,
        ],
      },
      {
        h: 'Halal Status at the Gyle Restaurant',
        p: [
          `The Gyle restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may name other west Edinburgh branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the South Gyle restaurant. Staff on 0131 380 5217 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Edinburgh the Gyle Opening Times by Day',
        p: [
          `The Gyle branch opens from 11:30am to 10pm on Monday and Tuesday. Wednesday to Friday start at the same time and close later at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm on Gyle Avenue. We checked these South Gyle hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Gyle Team',
        p: [
          `Ring 0131 380 5217 to reach staff at 11 Gyle Avenue in South Gyle. That number is listed on the official Nando's page for the Gyle branch.`,
          `Gyle staff can explain allergens in detail, since recipes and suppliers can change. Keep your order details handy when calling about an EH12 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near the Gyle",
        p: [
          `[Edinburgh Craigleith](/locations/edinburgh-craigleith/) at its retail park is about 3.1 miles away in a straight line. Edinburgh Fountain Park on Dundee Street sits roughly 3.8 miles from Gyle Avenue.`,
          `Edinburgh Lothian Road is about 4.2 miles from the South Gyle restaurant. Edinburgh Chambers Street in the Old Town lies around 4.8 miles away.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a tram stop at the Gyle?',
        a: `Yes, the Gyle says its tram stop sits a few yards from the western entrance. Nando's says trams on the line run roughly every eight minutes. That makes the tram a simple option from the city centre or airport. Check Edinburgh Trams for current service times before you set off.`,
      },
      {
        q: 'Can I park for free at the Gyle?',
        a: `Nando's lists free parking at the Gyle Shopping Centre on its official page. The centre says its car park is meant for Gyle shoppers only. We found no published time limit, so read the signs when you arrive. The tram stop beside the centre offers an easy alternative to driving in.`,
      },
      {
        q: 'What postcode should I use for Nando\'s at the Gyle?',
        a: `Nando's lists the restaurant postcode as EH12 9JR on its official page. The Gyle Shopping Centre gives EH12 9JY for the centre as a whole. Either should bring you to the right area of South Gyle. The Nando's Edinburgh the Gyle restaurant sits at 11 Gyle Avenue inside that area.`,
      },
    ],
  },

  'elephant-castle': {
    h1: "Nando's Elephant Castle | Address, Opening Times and Directions",
    title: "Nando's Elephant Castle | Address, Opening Times and Directions",
    keyword: "Nando's Elephant Castle",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/elephant-castle',
      'https://tfl.gov.uk/tube/stop/940GZZLUEAC/elephant-castle-underground-station',
      'https://www.tfl.gov.uk/bus/stop/490000073S/elephant-castle-station',
    ],
    intro: `Metro Central Heights on Newington Causeway sits a short walk from Elephant and Castle station. This Nando's Elephant Castle guide covers the address, opening hours and travel links. It also covers buses, parking advice and four nearby south London branches. Thursday and Friday stay open until 11pm for later dinners.`,
    sections: [
      {
        h: "Where Is Nando's Elephant Castle? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 4 at Metro Central Heights, 119 Newington Causeway. Use the postcode SE1 6BA when searching for the entrance on a map.`,
          `Nando's describes the branch as a short walk from the tube and rail station. The street map above shows Newington Causeway and the streets around the station.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 4, Metro Central Heights, 119 Newington Causeway, London'],
            ['Postcode', 'SE1 6BA'],
            ['Phone', '020 7378 7810'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Newington Causeway',
        p: [
          `Newington Causeway collection orders run through the Nando's app and official website. Choose the SE1 restaurant to see which collection times remain open today.`,
          `Delivery apps may reach flats and offices around Elephant and Castle, with postcode fees. Check our [Nando's menu prices for SE1 diners](/) page before ordering lunch.`,
        ],
      },
      {
        h: 'Elephant and Castle Tube and Rail Station',
        p: [
          `TfL lists Elephant and Castle underground station on London Road, SE1 6LW. Nando's says the restaurant is a short walk from both tube and train services.`,
          `We could not confirm an exact walking time from the station exits to Newington Causeway. Check TfL and National Rail Enquiries for current services before you travel.`,
        ],
      },
      {
        h: 'Buses Near Elephant and Castle Station',
        p: [
          `TfL lists a bus stop named Elephant and Castle Station beside the station. Its page links to route 136, among other services we could not list.`,
          `Use the TfL journey planner to find the best bus for your trip. Check live arrivals before heading to Newington Causeway in the evening.`,
        ],
      },
      {
        h: 'Driving to Newington Causeway in SE1',
        p: [
          `Drivers can enter SE1 6BA to reach Newington Causeway near Elephant and Castle. Central London charges such as ULEZ and the Congestion Charge may apply here.`,
          `Check the TfL website for zone boundaries and charges before you drive. Public transport may be simpler than driving into this busy part of SE1.`,
        ],
      },
      {
        h: 'Parking Advice Near Metro Central Heights',
        p: [
          `We found no parking information for the Elephant and Castle restaurant in our search. Street bays nearby are likely to be controlled, so read every sign.`,
          `Southwark Council publishes parking zones and charges on its official website. Booking apps may also list private spaces near the station for a fee.`,
        ],
      },
      {
        h: 'Halal Status at the Newington Causeway Restaurant',
        p: [
          `The Newington Causeway restaurant is not on the halal list kept on this site. Nando's keeps a longer official list that may name other south London branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the SE1 restaurant. Staff on 020 7378 7810 can also answer questions before you visit.`,
        ],
      },
      {
        h: 'Elephant and Castle Opening Times by Day',
        p: [
          `Newington Causeway opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday closes at 10:30pm, while Thursday and Friday run later until 11pm.`,
          `Saturday and Sunday both open at 11:30am and close at 10pm in SE1. We checked these Newington Causeway hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Newington Causeway Team',
        p: [
          `Call 020 7378 7810 to reach the team at Unit 4, Metro Central Heights. That number appears on the official Nando's page for this SE1 branch.`,
          `Newington Causeway staff can explain allergens, since recipes and suppliers can change. Keep your order reference ready when phoning about an SE1 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Elephant and Castle",
        p: [
          `[Southwark Arches London](/locations/southwark-arches-london/) on Blackfriars Road is about 0.6 miles away in a straight line. Waterloo at The Sidings in Waterloo Station sits roughly 0.8 miles away.`,
          `Clink Street near Bankside is about 0.9 miles from Newington Causeway. Vauxhall Arches on South Lambeth Road lies around 1.2 miles from the restaurant.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is the restaurant from Elephant and Castle station?',
        a: `Nando's describes the walk from Elephant and Castle tube and rail station as short. We could not confirm an exact walking time from the different station exits. A map app will show the quickest route to Metro Central Heights on Newington Causeway. Check TfL for planned closures before travelling, especially at weekends.`,
      },
      {
        q: 'Is there parking near the Newington Causeway restaurant?',
        a: `We found no parking details for this SE1 branch during our research online. Street bays in this busy area are likely to be controlled and limited. Southwark Council lists its parking zones and charges online for local drivers. Public transport through the nearby station may be the simpler choice for most.`,
      },
      {
        q: 'Which nights does the Elephant Castle branch stay open latest?',
        a: `The Nando's Elephant Castle branch stays open until 11pm on Thursday and Friday. Wednesday closes half an hour earlier, at 10:30pm, at the Newington Causeway restaurant. Monday, Tuesday, Saturday and Sunday all finish at 10pm after an 11:30am start. Check the official page before bank holidays, when SE1 hours may change.`,
      },
    ],
  },

  eltham: {
    h1: "Nando's Eltham | Address, Opening Times and Directions",
    title: "Nando's Eltham | Address, Opening Times and Directions",
    keyword: "Nando's Eltham",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/eltham',
      'https://www.accessable.co.uk/venues/eltham-station',
      'https://www.royalgreenwich.gov.uk/directory_record/1038756/eltham_-_orangery_lane_car_park',
      'https://www.royalgreenwich.gov.uk/directory_record/2511502/eltham_centre_car_park',
      'https://bustimes.org/localities/eltham-park',
    ],
    intro: `Eltham High Street runs through the town centre of Eltham in south east London. This Nando's Eltham guide covers the address, opening hours and nearby car parks. It also explains the station, local buses and four nearby branches. Doors open at 11:30am every day, with Sunday closing at 10pm here.`,
    sections: [
      {
        h: "Where Is Nando's Eltham? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at 168 to 176 Eltham High Street. Use the postcode SE9 1BJ when searching for the High Street entrance.`,
          `Nando's notes that eat in tables are not booked online at this branch. The street map above shows Eltham High Street and the roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, 168 to 176 Eltham High Street, London'],
            ['Postcode', 'SE9 1BJ'],
            ['Phone', '020 3984 2020'],
          ],
        },
      },
      {
        h: 'Delivery and Collection on Eltham High Street',
        p: [
          `Eltham collection orders can be placed through the Nando's app or official website. Choose the High Street restaurant to check which collection slots remain today.`,
          `Delivery apps may cover homes around Eltham, with fees set by your postcode. Look at our [Nando's prices for SE9 diners](/) page before you order.`,
        ],
      },
      {
        h: 'Walking From Eltham Station on Well Hall Road',
        p: [
          `Eltham station sits on Well Hall Road, with the postcode SE9 6SL. An access guide says a bus station stands directly in front of the station.`,
          `We could not confirm a walking time from the station to Eltham High Street. Check National Rail Enquiries for Eltham trains, then use a map app.`,
        ],
      },
      {
        h: 'Bus Routes Along Eltham High Street',
        p: [
          `A timetable site lists routes 132, 160, 162 and 660 on Eltham High Street. Routes B15 and B16 also appear on stop listings for the High Street.`,
          `Routes 160 and 162 also serve Eltham station, according to the same site. Check TfL live arrivals before heading to the High Street restaurant.`,
        ],
      },
      {
        h: 'Driving to Eltham High Street and Archery Road',
        p: [
          `Drivers can enter SE9 1BJ to reach the restaurant on Eltham High Street. Two council car parks sit on Archery Road, close to the High Street.`,
          `Eltham lies within the London ULEZ, so check your vehicle on the TfL site. Allow extra minutes if you have an Eltham collection slot booked tonight.`,
        ],
      },
      {
        h: 'Orangery Lane and Eltham Centre Car Parks',
        p: [
          `Royal Greenwich lists Orangery Lane car park on Archery Road with 96 bays. Three of those bays are for disabled drivers, and parking is pay and display.`,
          `The council also lists Eltham Centre car park on Archery Road with 60 bays. Check current charges on the Royal Greenwich website before you park.`,
        ],
      },
      {
        h: 'Halal Status at the Eltham Restaurant',
        p: [
          `The Eltham restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may cover other south east London branches.`,
          `Check nandos.co.uk/halal to confirm the current position for the High Street restaurant. Staff on 020 3984 2020 can also answer questions before your visit.`,
        ],
      },
      {
        h: 'Eltham Opening Times Through the Week',
        p: [
          `Eltham opens from 11:30am to 10pm on Monday and Tuesday each week. Wednesday to Friday keep the 11:30am start but close later at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm on Eltham High Street. We checked these SE9 hours in November 2026, so please confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Eltham Team',
        p: [
          `Ring 020 3984 2020 to reach staff at 168 to 176 Eltham High Street. That number is listed on the official Nando's page for the Eltham branch.`,
          `Eltham staff can explain allergens, as recipes and suppliers sometimes change. Keep your order reference handy when calling about an SE9 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Eltham",
        p: [
          `[Woolwich](/locations/woolwich/) on Powis Street is about 2.8 miles away in a straight line. Lewisham on Lee High Road sits roughly 2.9 miles from Eltham High Street.`,
          `Catford on Rushey Green is about 3.2 miles from the Eltham High Street restaurant. Greenwich Peninsula on Bugsby's Way lies around 3.3 miles from Eltham.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park near the Eltham restaurant?',
        a: `Orangery Lane car park on Archery Road has 96 pay and display bays. Eltham Centre car park, also on Archery Road, offers another 60 bays. Both are run by the Royal Borough of Greenwich, which publishes current charges. Check tariffs online before you leave your car near the High Street.`,
      },
      {
        q: 'Which buses run along Eltham High Street?',
        a: `A timetable site lists routes 132, 160, 162, 660, B15 and B16 there. Routes 160 and 162 also link the High Street with Eltham station. A bus station sits directly in front of the rail station, says an access guide. Check TfL live arrivals for current times before you travel.`,
      },
      {
        q: 'Can I book a table at the Eltham restaurant?',
        a: `Nando's says eat in bookings are not taken online for the Nando's Eltham branch. You can still order ahead for collection through the Nando's app or website. Call 020 3984 2020 if you have questions about a larger group. The restaurant opens at 11:30am every day on Eltham High Street.`,
      },
    ],
  },

  ely: {
    h1: "Nando's Ely | Address, Opening Times and Directions",
    title: "Nando's Ely | Address, Opening Times and Directions",
    keyword: "Nando's Ely",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/ely',
      'https://retaildestination.co.uk/?p=15698',
      'https://www.rateyournandos.com/restaurant/ely/review-0',
      'https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/costa-coffee-cambridgeshire-ely-leisure-village',
    ],
    intro: `Ely Leisure Village on Downham Road sits beside the A10 in Cambridgeshire. This Nando's Ely guide covers the unit address, opening hours and parking. It also explains the station walk, buses and nearby Cambridge branches. Wednesday to Friday stay open until 10:30pm, while other days close at 10pm.`,
    sections: [
      {
        h: "Where Is Nando's Ely? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 2 at Ely Leisure Village on Downham Road. Use the postcode CB6 2FE when planning your route to the leisure village.`,
          `The developer describes a 6.5 acre site beside the A10 at Downham Road. The street map above shows Downham Road and the roads around the site.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 2, Ely Leisure Village, Downham Road, Ely'],
            ['Postcode', 'CB6 2FE'],
            ['Phone', '01353 886800'],
          ],
        },
      },
      {
        h: 'Delivery and Collection at Ely Leisure Village',
        p: [
          `Ely collection orders run through the Nando's app and the official website online. Choose the Downham Road restaurant to see which collection times remain today.`,
          `Delivery apps may cover homes around Ely, with fees set by your postcode. Compare dishes on our [Nando's menu costs for Cambridgeshire diners](/) page first before ordering.`,
        ],
      },
      {
        h: 'Walking From Ely Station to Downham Road',
        p: [
          `One visitor review puts Ely railway station about 1.5 miles from the restaurant. That is a single estimate, so check a map before deciding to walk.`,
          `A taxi or bus may suit visitors who prefer not to walk that far. Check National Rail Enquiries for current Ely train times before travelling.`,
        ],
      },
      {
        h: 'Bus Travel to Ely Leisure Village',
        p: [
          `Our search found no bus stop or route details for the leisure village. Use Traveline with the postcode CB6 2FE to plan a journey by bus.`,
          `Cambridgeshire County Council also publishes local bus information on its official website. Check evening times carefully before dinner, since some local services may finish early.`,
        ],
      },
      {
        h: 'Driving to Ely Leisure Village From the A10',
        p: [
          `The leisure village sits beside the A10 at Downham Road, says the developer. Drivers can enter CB6 2FE in a sat nav to reach the site entrance directly.`,
          `Weekend evenings can make the leisure village car park busier than usual. Allow extra minutes if you have an Ely collection slot booked tonight.`,
        ],
      },
      {
        h: 'Parking at Ely Leisure Village',
        p: [
          `The developer says the leisure village has 380 car parking spaces for visitors. We could not confirm whether parking here is free or limited by time.`,
          `Access guides for other venues on the site list nearby Blue Badge bays. Read the car park signs carefully when you arrive on Downham Road.`,
        ],
      },
      {
        h: 'Halal Status at the Ely Restaurant',
        p: [
          `The Ely restaurant does not appear on the halal list kept on this site. Nando's keeps a longer official list that may name other Cambridgeshire branches.`,
          `Visit nandos.co.uk/halal to confirm the current position for the Downham Road restaurant. Staff on 01353 886800 can also answer questions before you visit Ely.`,
        ],
      },
      {
        h: 'Ely Opening Times From Monday to Sunday',
        p: [
          `Ely opens from 11:30am to 10pm on Monday and Tuesday at the leisure village. Wednesday to Friday at Ely keep that start time and close at 10:30pm.`,
          `Saturday and Sunday both run from 11:30am to 10pm on Downham Road. We checked these Ely hours in November 2026, so confirm holidays online.`,
        ],
      },
      {
        h: 'Phone Number for the Ely Team',
        p: [
          `Call 01353 886800 to reach the staff team at Unit 2, Ely Leisure Village. That number appears on the official Nando's page for the Ely branch.`,
          `Ely staff can explain allergens in detail, as recipes and suppliers can change. Have your order reference ready when calling about a CB6 collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Ely",
        p: [
          `[Cambridge Retail Park](/locations/cambridge-retail-park/) on Newmarket Road is about 14.6 miles away in a straight line. Cambridge St Andrews Street in the city centre sits roughly 15.3 miles away.`,
          `Cambridge Leisure on Clifton Way is about 15.9 miles from Downham Road. Huntingdon at Tower Fields Leisure Park lies around 18.7 miles from Ely.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is the Ely restaurant from the railway station?',
        a: `One visitor review puts Ely station roughly 1.5 miles from the leisure village. That walk may take some time, so a taxi could suit many visitors. We could not confirm a bus route between the station and Downham Road. Check a map app for the best route before you set off.`,
      },
      {
        q: 'Is there parking at Ely Leisure Village?',
        a: `Yes, the developer says the leisure village has 380 car parking spaces. We could not confirm whether those spaces are free or time limited. Blue Badge bays are listed near other venues on the same site. Read the signs on arrival for any current parking rules at Downham Road in Ely.`,
      },
      {
        q: 'What time does the Ely branch close on Friday?',
        a: `The Nando's Ely branch closes at 10:30pm on Friday after an 11:30am opening. Wednesday and Thursday share that later closing time at the Downham Road leisure village. Monday, Tuesday, Saturday and Sunday close earlier in Ely, at 10pm. Check the official Nando's page before bank holidays, when Ely hours may change.`,
      },
    ],
  },
};
