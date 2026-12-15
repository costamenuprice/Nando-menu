// Batch 0: researched branch articles written in the main session (2026-12-11).
// Same rules and section order as src/data/location-articles.ts.
import type { LocationArticle } from '../location-articles';

export const ARTICLES: Record<string, LocationArticle> = {
  aintree: {
    h1: "Nando's Aintree | Address, Opening Times and Directions",
    title: "Nando's Aintree | Address, Opening Times and Directions",
    keyword: "Nando's Aintree",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/aintree',
      'https://retailparks.thecrownestate.co.uk/aintree-shopping-park',
      'https://www.accessable.co.uk/the-crown-estate/aintree-shopping-park/access-guides/aintree-shopping-park',
      'https://bustimes.org/stops/2800S53007A',
      'https://en.wikipedia.org/wiki/Old_Roan_railway_station',
    ],
    intro: `A retail park meal sounds simple until Sunday hours and bus routes catch you out. Race days and busy weekends can slow traffic along Ormskirk Road. This Nando's Aintree guide gathers the checked address, opening hours and travel details. Scroll on for parking, trains and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Aintree? Address, Postcode and Map",
        p: [
          `The restaurant sits inside Aintree Shopping Park on Ormskirk Road in Merseyside. Type the postcode L9 5AN into your sat nav to reach the park entrance.`,
          `The shopping park lies north of Liverpool city centre, close to the Aintree area. The street map above shows the park layout and the roads around it.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Aintree Shopping Park, Ormskirk Road, Aintree'],
            ['Postcode', 'L9 5AN'],
            ['Phone', '0151 523 1881'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Aintree",
        p: [
          `Nando's handles collection orders through its own app and website at many branches. Search for Aintree in the app to see the options for this restaurant.`,
          `Delivery apps may reach your street, with fees set by your exact postcode. See dishes, calories and prices in our [Nando's price list](/) before ordering.`,
        ],
      },
      {
        h: 'Walking to Aintree Shopping Park From Old Roan Station',
        p: [
          `The shopping park owner puts Old Roan station about ten minutes away on foot. One access guide gives the distance as roughly half a mile instead.`,
          `Old Roan sits on the Ormskirk branch of the Merseyrail Northern line. Check Merseyrail for current train times before you leave home or work.`,
        ],
      },
      {
        h: 'Bus Routes and Stops Near Aintree Shopping Park',
        p: [
          `The Aintree Retail Park bus stop sits within about 150 metres of the shops. The park owner lists Arriva routes 300, 310 and 345 at that stop.`,
          `Stops face both directions on Ormskirk Road, toward Liverpool and toward Skelmersdale. Timetables change during the year, so check Arriva before you travel.`,
        ],
      },
      {
        h: 'Driving to Aintree Shopping Park on Ormskirk Road',
        p: [
          `Drivers reach the park from Ormskirk Road, which links Aintree with north Liverpool. Race meetings at nearby Aintree Racecourse can bring heavier traffic to local roads.`,
          `Plan extra time on big race days, especially around the Grand National meeting. Use the postcode L9 5AN to find the car park entrance easily.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Aintree",
        p: [
          `Aintree Shopping Park has its own surface car park, free and open all day. The car park has no height barrier, so taller vehicles can enter too.`,
          `Blue Badge bays and parent and child bays are marked across the car park. Busy weekend afternoons may mean a longer walk from the furthest spaces.`,
        ],
      },
      {
        h: "Is Nando's Aintree Halal? What to Check Before Visiting",
        p: [
          `This restaurant is not part of the halal list we keep on our site. Nando's publishes its own longer official list and updates it over time.`,
          `Head to nandos.co.uk/halal to confirm the current position for this branch. Staff on 0151 523 1881 can also help with any questions you have.`,
        ],
      },
      {
        h: 'Aintree Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday opening runs from 11am to 10pm at this branch. Wednesday to Friday stay open later, from 11am until 10:30pm each night.`,
          `Saturday hours run from 11am to 10pm, as checked against official data in November 2026. Sunday closes early at 7pm, so plan evening meals on other days.`,
        ],
      },
      {
        h: 'How to Contact the Aintree Branch',
        p: [
          `Ring the restaurant on 0151 523 1881 with questions about a planned visit or order. That number comes from the official Nando's page for the Aintree branch.`,
          `Ask staff about allergens in person, since recipes and suppliers can change. Keep your order details close if you are calling about a collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Aintree",
        p: [
          `[Liverpool Stonedale](/locations/liverpool-stonedale/) is the closest alternative, about 2.3 miles away in a straight line. New Brighton sits about 4.8 miles away, across the River Mersey on the Wirral.`,
          `Liverpool Edge Lane and Liverpool Queen Square are each about 5.2 miles away. Queen Square suits trips that combine a meal with Liverpool city centre.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Is parking free at Nando's Aintree?",
        a: `Yes, Aintree Shopping Park offers a free surface car park open all day. There is no height barrier, which helps drivers of vans and taller cars. Blue Badge and parent and child bays sit within the same car park. Check signs on arrival in case the park changes its parking rules.`,
      },
      {
        q: 'Which station is closest to Aintree Shopping Park?',
        a: `Old Roan station on the Merseyrail Northern line is the closest railway stop. The park owner lists the walk at about ten minutes from the station. An access guide gives the distance as about half a mile on foot. Check Merseyrail for train times, as evening and Sunday services differ.`,
      },
      {
        q: 'What time does the Aintree branch close on Sunday?',
        a: `The Aintree branch closes at 7pm on Sunday, earlier than any other day. Opening starts at 11am, giving an eight hour window for Sunday visits. Weekday evenings stay open until 10pm or 10:30pm depending on the day. Check the official Nando's page before bank holidays and festive dates each year.`,
      },
    ],
  },

  aldershot: {
    h1: "Nando's Aldershot | Address, Opening Times and Directions",
    title: "Nando's Aldershot | Address, Opening Times and Directions",
    keyword: "Nando's Aldershot",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/aldershot',
      'https://westgate-leisure.co.uk/stores/nandos',
      'https://www.yourparkingspace.co.uk/aldershot/aldershot-westgate-parking',
      'https://ratings.food.gov.uk/api/download-data/xml/establishments/528932',
    ],
    intro: `Planning a meal at Westgate gets tricky when parking limits and Sunday hours differ. A free parking window also means watching the clock during longer visits. This Nando's Aldershot guide gathers the checked address, hours and parking rules. Read on for trains, driving tips and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Aldershot? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 4 of Westgate on Alexandra Road, Aldershot. Enter the postcode GU11 1NX into your sat nav before setting off.`,
          `Westgate is a retail and leisure scheme on the western side of the town centre. The street map above shows Alexandra Road and the surrounding streets.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 4, Westgate, Alexandra Road, Aldershot'],
            ['Postcode', 'GU11 1NX'],
            ['Phone', '01252 311499'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Aldershot",
        p: [
          `Collection orders run through the Nando's app and website at many restaurants. Search for Aldershot in the app to see what this branch offers today.`,
          `Delivery apps may cover nearby streets, and fees depend on your exact postcode. Check dishes, calories and prices on our [Nando's menu prices](/) page first.`,
        ],
      },
      {
        h: 'Walking to Westgate From Aldershot Station',
        p: [
          `The official branch page puts Aldershot station about fifteen minutes away on foot. South Western Railway trains serve the station, with links toward London and Alton.`,
          `Use the map above to plan the walk through the town centre to Westgate. Check National Rail for train times and engineering works before travelling.`,
        ],
      },
      {
        h: 'Bus Travel to Westgate in Aldershot Town Centre',
        p: [
          `Local buses serve Aldershot town centre, a short walk from the Westgate scheme. Route numbers were not confirmed for this guide, so check before travelling.`,
          `Traveline South East plans bus journeys across Hampshire and Surrey online. Enter the postcode GU11 1NX to find the closest stop to the restaurant at Westgate.`,
        ],
      },
      {
        h: 'Driving to Westgate and Using Wellington Avenue',
        p: [
          `Drivers reach the Westgate car park from Wellington Avenue, according to parking listings. The car park sits underground, below the shops and restaurants of Westgate.`,
          `Follow town centre signs for Westgate once you reach Aldershot by car or van. Allow time to find a space during busy weekend and evening periods.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Aldershot",
        p: [
          `The official branch page lists four hours of free parking at the Westgate site. Parking listings describe an underground car park with around 500 spaces.`,
          `Stays beyond four hours may cost extra, so note your arrival time carefully. The Morrisons help desk at Westgate handles questions about the car park.`,
        ],
      },
      {
        h: "Is Nando's Aldershot Halal? What to Check Before Visiting",
        p: [
          `This branch does not appear on the halal list we publish on our site. Nando's keeps a longer official list, and it changes from time to time.`,
          `Visit nandos.co.uk/halal to confirm the current status for this restaurant. You can also ring 01252 311499 and ask the team at Westgate directly.`,
        ],
      },
      {
        h: 'Aldershot Opening Times on Weekdays and Weekends',
        p: [
          `Each day opens at 11:30am at the Westgate branch, based on the official listing. Monday and Tuesday close at 10pm, while Wednesday to Friday close at 10:30pm.`,
          `Saturday closes at 10pm, and Sunday closes earlier at 9pm each week. These times were checked on 29 November 2026 against official Nando's data.`,
        ],
      },
      {
        h: 'How to Contact the Aldershot Branch',
        p: [
          `Phone the team on 01252 311499 with any questions before you travel to Westgate. The number is listed on the official Nando's restaurant page for Aldershot.`,
          `Raise allergen questions with staff in person, as recipes can change over time. Have your order details ready if you call about a collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Aldershot",
        p: [
          `[Farnham Brightwells Yard](/locations/farnham-brightwells-yard/) is the closest alternative, about 2.6 miles away in a straight line. Camberley sits about 6.1 miles away, inside The Atrium on Park Street.`,
          `Guildford is about 8.4 miles away on Friary Street in the town centre. Woking is about 10.4 miles away on Chertsey Road in the town centre.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Is parking free at Nando's Aldershot?",
        a: `The official branch page lists four hours of free parking at Westgate. The underground car park is reached from Wellington Avenue, according to listings. Longer stays may carry a charge, so keep an eye on the time. Ask the Morrisons help desk at Westgate if you have car park questions.`,
      },
      {
        q: 'How far is Westgate from Aldershot station?',
        a: `The official branch page lists a walk of about fifteen minutes from the station. South Western Railway runs the trains that call at Aldershot station. Use the map on this page to plan your walk through the town centre. Check National Rail for any planned engineering works before you travel.`,
      },
      {
        q: 'What time does the Aldershot branch close on Sunday?',
        a: `The Aldershot branch closes at 9pm on Sunday, an hour earlier than on Saturday. Sunday opening starts at 11:30am, the same time as every other day. Wednesday to Friday stay open the latest, until 10:30pm each night. Check the official Nando's page before bank holidays, when opening hours can often change.`,
      },
    ],
  },

  altrincham: {
    h1: "Nando's Altrincham | Address, Opening Times and Directions",
    title: "Nando's Altrincham | Address, Opening Times and Directions",
    keyword: "Nando's Altrincham",
    secondary: [],
    sources: [
      'https://www.nandos.co.uk/restaurants/altrincham',
      'https://en.wikipedia.org/wiki/Altrincham_Interchange',
      'https://www.trafford.gov.uk/parking/where-park-trafford/paid-parking-altrincham-and-timperley',
      'https://ratings.food.gov.uk/api/download-data/xml/establishments/951417',
    ],
    intro: `Eating near Altrincham Interchange sounds easy until Sunday hours and parking rules differ. Town centre car parks and early Sunday closing both need some planning. This Nando's Altrincham guide gathers the checked address, opening hours and travel options. Read on for trams, buses and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Altrincham? Address, Postcode and Map",
        p: [
          `The restaurant sits at 48 to 50 Stamford New Road in Altrincham town centre. Enter the postcode WA14 1EJ to reach the street by car or taxi.`,
          `Stamford New Road also holds Altrincham Interchange, the town's bus, rail and tram hub. The street map above shows the restaurant and the nearby interchange.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', '48 to 50 Stamford New Road, Altrincham'],
            ['Postcode', 'WA14 1EJ'],
            ['Phone', '0161 928 7135'],
          ],
        },
      },
      {
        h: "Delivery and Collection From Nando's Altrincham",
        p: [
          `The Nando's app and website handle collection orders at many of its restaurants. Search for Altrincham in the app to check what this branch offers.`,
          `Delivery apps may reach your address, and fees depend on your postcode. Look over our [complete Nando's menu](/) to compare dishes, calories and prices first.`,
        ],
      },
      {
        h: 'Walking From Altrincham Interchange to the Restaurant',
        p: [
          `Altrincham Interchange sits on Stamford New Road, the same street as the restaurant. One listing puts the Altrincham tram stop about 350 feet away on foot.`,
          `Northern trains on the Mid Cheshire line call at the interchange rail platforms. Follow the map above for the short walk along Stamford New Road.`,
        ],
      },
      {
        h: 'Trams and Buses at Altrincham Interchange',
        p: [
          `Altrincham is the terminus of the Metrolink Altrincham line from Manchester city centre. Trams arrive here regularly, so checking times on the Bee Network helps.`,
          `The interchange bus station also sits on Stamford New Road beside the platforms. Check the Bee Network journey planner for current bus routes and times.`,
        ],
      },
      {
        h: 'Driving Into Altrincham Town Centre',
        p: [
          `Drivers heading to Stamford New Road should use town centre car parks nearby. Trafford Council charges in its Altrincham car parks from Monday to Saturday.`,
          `Council charging hours run from 8am to 6pm on those six days. Check signs on arrival, as tariffs and rules can change during the year.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Altrincham",
        p: [
          `The Stamford Quarter car park is privately run, with around 720 spaces listed. Listings show last entry at 6:30pm and last exit at 11:30pm each evening.`,
          `Trafford Council also runs paid car parks across the town centre for shoppers. Check the council parking page for current tariffs before you set off.`,
        ],
      },
      {
        h: "Is Nando's Altrincham Halal? What to Check Before Visiting",
        p: [
          `This branch is not included on the halal list we publish on this site. Nando's runs its own longer official list, which changes over time.`,
          `Check nandos.co.uk/halal for the current status of the Altrincham restaurant. You can also call 0161 928 7135 and ask staff at Stamford New Road directly.`,
        ],
      },
      {
        h: 'Altrincham Opening Times on Weekdays and Weekends',
        p: [
          `Monday to Saturday opening runs from 11:30am until 10:30pm at this branch. Those opening hours stay the same across all six days of the week.`,
          `Sunday is shorter, running from 11:30am until 6pm, as checked in November 2026. Plan Sunday dinners early or choose a nearby branch with later hours.`,
        ],
      },
      {
        h: 'How to Contact the Altrincham Branch',
        p: [
          `Call 0161 928 7135 to reach the team at the Stamford New Road restaurant. The number comes from the official Nando's page for the Altrincham restaurant.`,
          `Ask about allergens in person, since recipes and suppliers can change over time. Keep your receipt nearby if you call about a collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Altrincham",
        p: [
          `[Manchester Trafford Retail Park](/locations/manchester-trafford-retail-park/) is the closest alternative, about 5.3 miles away. The Trafford Centre branch sits about 5.4 miles away in a straight line.`,
          `Manchester Parrs Wood and Manchester the Snow Centre are each about 5.6 miles away. Those branches can suit Sunday evenings after Altrincham closes at 6pm.`,
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get to Nando's Altrincham by tram?",
        a: `Take a Metrolink tram to Altrincham, the last stop on the Altrincham line. The tram stop sits inside Altrincham Interchange on Stamford New Road. One listing puts the restaurant about 350 feet from the tram stop. Check the Bee Network website for current tram times and any planned engineering works.`,
      },
      {
        q: 'What time does the Altrincham branch close on Sunday?',
        a: `The Altrincham branch closes at 6pm on Sunday, much earlier than other days. Sunday opening starts at 11:30am, the same as the rest of the week. Monday to Saturday hours run from 11:30am until 10:30pm each night. Nearby Manchester branches may suit later Sunday meals, so check their opening hours first.`,
      },
      {
        q: 'Where can I park near Stamford New Road?',
        a: `The privately run Stamford Quarter car park lists around 720 spaces nearby. Listings show last entry at 6:30pm, so evening visitors need to plan ahead. Trafford Council car parks in Altrincham charge from 8am to 6pm, Monday to Saturday. Check current tariffs on the operator and council websites before you go.`,
      },
    ],
  },

  'antrim-junction': {
    h1: "Nando's Antrim The Junction | Address, Opening Times and Directions",
    title: "Nando's Antrim The Junction | Address, Opening Times and Directions",
    keyword: "Nando's Antrim The Junction",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/antrim-junction',
      'https://hospitalityireland.com/restaurant/new-nandos-restaurant-opens-at-the-junction-retail-and-leisure-park-in-co-antrim-90772',
      'https://www.accessable.co.uk/antrim-and-newtownabbey-borough-council/access-guides/the-junction',
    ],
    intro: `Visiting a retail park in Antrim gets harder when bus times and opening hours vary. Early weekday closing also catches out diners planning a late meal. This Nando's Antrim The Junction guide gathers the checked address, hours and bus routes. Read on for parking and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Antrim The Junction? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit FB1 at The Junction Retail and Leisure Park. The park lies on Ballymena Road in Antrim, County Antrim, Northern Ireland.`,
          `Enter the postcode BT41 4LL into your sat nav to reach the park. The street map above shows the park and the roads that lead there.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit FB1, The Junction Retail and Leisure Park, Ballymena Road, Antrim'],
            ['Postcode', 'BT41 4LL'],
            ['Phone', '028 9433 9092'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From The Junction in Antrim',
        p: [
          `Nando's runs collection orders through its app and website at many branches. Search for Antrim in the app to see what this restaurant offers for collection.`,
          `Delivery apps may serve your address, with fees based on your postcode. Browse our [Nando's food menu](/) to compare dishes and prices before ordering.`,
        ],
      },
      {
        h: 'Walking to the Restaurant From the Nearest Bus Stop',
        p: [
          `The official branch page says the restaurant is about five minutes from the bus stop. That walk crosses the retail park, so watch for moving cars.`,
          `Use the map above to follow the footpaths between the stop and the unit. Allow extra time in winter, when evenings get dark early.`,
        ],
      },
      {
        h: 'Bus Routes to The Junction Retail and Leisure Park',
        p: [
          `The official branch page lists bus services 218, 219, 321 and 1E. Translink runs public bus services across Northern Ireland, including these Antrim routes.`,
          `Check the Translink journey planner for current times before you leave home or work. Routes and timetables change during the year, especially on Sundays and holidays.`,
        ],
      },
      {
        h: 'Driving to The Junction on Ballymena Road',
        p: [
          `Drivers reach the park from Ballymena Road on the edge of Antrim town. Use the postcode BT41 4LL to find the correct entrance to the site.`,
          `The nearest Belfast branches sit about fourteen to fifteen miles away in a straight line. Check traffic updates before setting off at busy morning and evening commuting times.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Antrim The Junction",
        p: [
          `The official branch page mentions free parking outside the restaurant at The Junction. The retail park car park serves the shops and restaurants on site.`,
          `Blue Badge holders should look for marked bays close to the main units. Check signs on arrival in case the park adds time limits later.`,
        ],
      },
      {
        h: 'Is the Antrim Junction Branch Halal? What to Check',
        p: [
          `This restaurant is not on the halal list we publish on this site. Nando's keeps a longer official list and updates it from time to time.`,
          `Look at nandos.co.uk/halal for the current status of this Antrim branch. Staff on 028 9433 9092 can also answer your questions before you visit.`,
        ],
      },
      {
        h: 'Antrim Junction Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday opening runs from 11:30am until 9pm at this Antrim branch. Wednesday to Friday stay open later, from 11:30am until 10:30pm.`,
          `Saturday runs until 10pm, and Sunday closes at 9pm, as checked in November 2026. Other websites show different hours, so confirm times on the official Nando's page.`,
        ],
      },
      {
        h: 'How to Contact the Antrim Junction Branch',
        p: [
          `Call 028 9433 9092 to reach the team at The Junction in Antrim directly. The number appears on the official Nando's page for this restaurant.`,
          `Ask staff about allergens in person, as recipes and suppliers can change over time. Have your order details ready when calling about a collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Antrim The Junction",
        p: [
          `[Belfast Abbey Centre](/locations/belfast-abbey-centre/) is the closest alternative, about 13.6 miles away in a straight line. Belfast Boucher Crescent sits about 14.9 miles away in south Belfast.`,
          `Belfast Victoria Square and Belfast the O2 are each about 15.3 miles away. Those city branches suit trips that include shopping or an arena event.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which buses stop near The Junction in Antrim?',
        a: `The official branch page lists bus services 218, 219, 321 and 1E. The restaurant sits about five minutes on foot from the nearest bus stop. Translink runs these services, so its online journey planner shows current times. Check timetables before Sunday or bank holiday trips, when bus services often change.`,
      },
      {
        q: 'Is parking free at The Junction Retail and Leisure Park?',
        a: `The official branch page mentions free parking right outside the restaurant at The Junction. The car park serves all the shops and restaurants at The Junction. Blue Badge holders should look for marked bays near the main units. Read signs on arrival, since retail parks can change their parking rules.`,
      },
      {
        q: 'Does the Antrim Junction branch close early on weekdays?',
        a: `Yes, Monday and Tuesday close at 9pm, earlier than the rest of the working week. Wednesday to Friday stay open until 10:30pm, according to official data. Saturday closes at 10pm, while Sunday closes at 9pm each week at this branch. Other listing websites show different times, so check the official page first.`,
      },
    ],
  },

  ashford: {
    h1: "Nando's Ashford Eureka | Address, Opening Times and Directions",
    title: "Nando's Ashford Eureka | Address, Opening Times and Directions",
    keyword: "Nando's Ashford Eureka",
    secondary: [],
    sources: [
      'https://nandos.co.uk/restaurants/ashford',
      'https://visitkent.co.uk/attractions/eureka-entertainment-complex-16440',
      'https://bustimes.org/localities/ashford-kent',
      'https://ratings.food.gov.uk/api/download-data/xml/establishments/1773772',
    ],
    intro: `Ashford has two Nando's branches, so picking the right one matters before you drive. Mixing up the Eureka site and the outlet branch can add a journey. This Nando's Ashford Eureka guide gathers the checked address, hours and directions. Read on for parking, buses and nearby branches before you go.`,
    sections: [
      {
        h: "Where Is Nando's Ashford Eureka? Address, Postcode and Map",
        p: [
          `The restaurant sits in Unit 5a at Eureka Entertainment on Rutherford Road, Ashford. Enter the postcode TN25 4BN into your sat nav before you leave.`,
          `The official page places it beside Cineworld, a Bannatyne health club and Travelodge. The street map above shows the leisure park and its access roads.`,
        ],
        table: {
          head: ['Detail', 'Information'],
          rows: [
            ['Address', 'Unit 5a, Eureka Entertainment, Rutherford Road, Ashford, Kent'],
            ['Postcode', 'TN25 4BN'],
            ['Phone', '01233 665011'],
          ],
        },
      },
      {
        h: 'Delivery and Collection From the Eureka Branch in Ashford',
        p: [
          `Collection orders work through the Nando's app and website at many restaurants. Choose the Ashford Eureka branch, not the outlet one, when ordering ahead.`,
          `Delivery apps may cover your address, and fees vary with your exact postcode and distance. Compare dishes and prices on our [Nando's UK prices](/) page first.`,
        ],
      },
      {
        h: 'Getting to Eureka From Ashford International Station',
        p: [
          `Stagecoach route 666 links Ashford railway station with the Eureka Park stop. That route runs between Faversham and Ashford, via Boughton Lees and Eureka Park.`,
          `Check the Stagecoach website for current times before relying on this route. A taxi from the station rank is another option for late evening journeys.`,
        ],
      },
      {
        h: 'Bus Routes and Stops at Eureka Park',
        p: [
          `The Eureka Park stop sits beside Thomson Road, close to the leisure park. Stagecoach routes 525 and 666 both call at this stop, according to bustimes.`,
          `Route 525 runs between Ashford and Aldington through the surrounding villages. Timetables change during the year, so check Stagecoach before evening or Sunday trips.`,
        ],
      },
      {
        h: 'Driving to Eureka From Junction 9 of the M20',
        p: [
          `The official branch page tells drivers to leave the M20 at Junction 9. Follow local signs for Eureka Leisure Park once you leave the motorway.`,
          `The Ashford Designer Outlet branch sits near Junction 10, so choose carefully. Use the postcode TN25 4BN to avoid ending up at the wrong site.`,
        ],
      },
      {
        h: "Where to Park Near Nando's Ashford Eureka",
        p: [
          `The official branch page says parking is free for customers at Eureka. The cinema on the same site also describes its parking as free.`,
          `Cineworld lists two disabled bays left of its entrance and four on the right. Arrive early on busy film nights, when the car park fills faster.`,
        ],
      },
      {
        h: 'Is the Ashford Eureka Branch Halal? What to Check',
        p: [
          `This restaurant is not included on the halal list published on our site. Nando's keeps its own longer official list, which changes from time to time.`,
          `Check nandos.co.uk/halal to confirm the current status for this branch. You can also ring 01233 665011 and ask the Eureka team before you visit.`,
        ],
      },
      {
        h: 'Ashford Eureka Opening Times on Weekdays and Weekends',
        p: [
          `Doors open at 11:30am every day at the Eureka branch, based on official data. Monday and Tuesday close at 10pm, and Wednesday to Friday run until 10:30pm.`,
          `Saturday and Sunday both close at 10pm, as checked on 29 November 2026. Festive hours can differ, so check the official page in December.`,
        ],
      },
      {
        h: 'How to Contact the Ashford Eureka Branch',
        p: [
          `Ring 01233 665011 to reach the restaurant team at Eureka Entertainment in Ashford directly. That number is listed on the official Nando's page for this branch.`,
          `Ask about allergens in person, since recipes and suppliers can change. Mention the Eureka site when calling, so staff know which branch you mean.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Ashford Eureka",
        p: [
          `[Ashford Designer Outlet](/locations/ashford-designer-outlet/) is the closest alternative, about 1.6 miles away in a straight line. Canterbury sits about 12.1 miles away on St Peter's Street.`,
          `Sittingbourne is about 13.9 miles away at Bourne Place on St Michael's Road. Maidstone is about 17.2 miles away on Earl Street in the town centre.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at the Ashford Eureka branch?',
        a: `Yes, the official branch page says parking is free for customers at Eureka. The car park also serves Cineworld, the health club and the Travelodge. Cineworld lists six disabled bays split across both sides of its entrance. Film nights can fill spaces quickly, so allow extra time to find one.`,
      },
      {
        q: 'How do I tell the two Ashford branches apart?',
        a: `This branch sits at Eureka Entertainment, reached from Junction 9 of the M20. The other branch sits inside Ashford Designer Outlet, near Junction 10 instead. The outlet branch lies about 1.6 miles away from Eureka in a straight line. Check the postcode TN25 4BN before driving to reach the right site.`,
      },
      {
        q: 'Which buses stop near Eureka Leisure Park?',
        a: `Stagecoach routes 525 and 666 both call at the Eureka Park stop. Route 666 also serves Ashford railway station on its way through the town centre. The stop sits beside Thomson Road, close to the leisure park entrance. Check the Stagecoach website for current times before evening or Sunday trips.`,
      },
    ],
  },
};
