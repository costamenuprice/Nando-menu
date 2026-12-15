// Batch 6: last 10 branches, written in the main session (rules in src/data/location-articles.ts).
import type { LocationArticle } from '../location-articles';

const t = (address: string, postcode: string, phone: string) => ({
  head: ['Detail', 'Information'],
  rows: [['Address', address], ['Postcode', postcode], ['Phone', phone]],
});

export const ARTICLES: Record<string, LocationArticle> = {
  'wood-green': {
    h1: "Nando's Wood Green | Address, Opening Times and Directions",
    title: "Nando's Wood Green | Address, Opening Times and Directions",
    keyword: "Nando's Wood Green",
    secondary: [],
    sources: ['https://nandos.co.uk/restaurants/wood-green', 'https://www.openingtimesin.uk/nandos-wood-green', 'https://rateyournandos.com/restaurant/wood-green/review-12'],
    intro: `Busy High Road traffic and changing weekend hours can complicate a north London meal. Saturday opens later than weekdays here, which surprises lunchtime visitors. This Nando's Wood Green guide gathers the checked address, hours and travel options. Read on for the tube, parking advice and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Wood Green Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits at Hollywood Green, 180 High Road, in Wood Green, north London. Use the postcode N22 6EJ for sat nav, taxis and delivery riders.`,
          `Hollywood Green is a leisure complex on High Road that also holds a cinema. The street map above shows the complex and the surrounding Wood Green streets.`,
        ],
        table: t('Hollywood Green, 180 High Road, Wood Green, London', 'N22 6EJ', '020 8889 2936'),
      },
      {
        h: 'Delivery and Collection From Hollywood Green in Wood Green',
        p: [
          `Collection orders run through the Nando's app and website at many London branches. Search Wood Green in the app to see what the High Road kitchen offers.`,
          `Delivery apps cover much of Haringey, with fees based on your exact postcode. Check our [Nando's menu and prices](/) page before you place an order.`,
        ],
      },
      {
        h: 'Walking From Wood Green Tube Station on the Piccadilly Line',
        p: [
          `Wood Green station on the Piccadilly line is the closest tube stop to Hollywood Green. One directory puts the station only about 320 feet from the restaurant.`,
          `Piccadilly line trains link Wood Green with King's Cross and central London directly. Check TfL Go for lift access and service changes before you travel.`,
        ],
      },
      {
        h: 'Bus Travel Along High Road in Wood Green',
        p: [
          `Many London bus routes run along High Road through the centre of Wood Green. Route numbers were not confirmed for this guide, so check TfL before travelling.`,
          `The TfL journey planner shows the closest stop to N22 6EJ and live arrivals. Contactless cards and Oyster cards both work on every London bus route.`,
        ],
      },
      {
        h: 'Driving to Wood Green and London ULEZ Rules',
        p: [
          `Wood Green sits in Haringey, inside the London Ultra Low Emission Zone covering all boroughs. Check your vehicle on the TfL ULEZ checker before driving to High Road.`,
          `The area lies outside the central Congestion Charge zone around the City and West End. Expect slow traffic on High Road during weekend shopping hours and evenings.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Wood Green',
        p: [
          `No official parking details were confirmed for the Hollywood Green restaurant during research. A diner review mentions paid parking in a neighbouring complex, but prices may have changed.`,
          `Read the tariff signs before leaving your car anywhere near High Road. The tube often suits Wood Green visits better than driving at busy times.`,
        ],
      },
      {
        h: 'Is the Wood Green Branch Halal? What to Check First',
        p: [
          `The Wood Green restaurant does not appear on the halal list on this site. Nando's keeps its own longer official list and updates it over time.`,
          `Visit nandos.co.uk/halal to confirm the current status for the Hollywood Green branch. Staff on 020 8889 2936 can also answer your questions directly by phone.`,
        ],
      },
      {
        h: 'Wood Green Opening Times on Weekdays and Weekends',
        p: [
          `Monday to Thursday opening runs from 10:30am until 10:30pm at Hollywood Green. Friday starts slightly later at 11am and still closes at 10:30pm that night.`,
          `Saturday opens later at noon and runs until 10:30pm, as checked in November 2026. Sunday returns to the early 10:30am start with a 10:30pm close again.`,
        ],
      },
      {
        h: 'How to Contact the Wood Green Branch on High Road',
        p: [
          `Call 020 8889 2936 to reach the team at the Wood Green restaurant. That phone number appears on the official Nando's page for Hollywood Green.`,
          `Raise allergen questions in person with staff, since recipes and suppliers can change. Mention your order name if you call about a Wood Green collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Wood Green",
        p: [
          `[Finsbury Park](/locations/finsbury-park/) is the closest alternative, about 2.0 miles away in a straight line. Southgate sits about 2.6 miles away on Station Parade near Osidge.`,
          `Stoke Newington is about 2.7 miles away on Stoke Newington Church Street. Finchley Great North Leisure Park lies about 2.8 miles away to the northwest.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which tube station is closest to the Wood Green branch?',
        a: `Wood Green station on the Piccadilly line is the closest tube stop. One directory puts it about 320 feet from the Hollywood Green restaurant. Piccadilly line trains run direct to King's Cross, Holborn and Leicester Square. Check the TfL Go app before travelling for lift status and any weekend line closures.`,
      },
      {
        q: 'What time does the Wood Green branch open on Saturday?',
        a: `Saturday opening starts at noon, later than any other day at Hollywood Green. Monday to Thursday and Sunday all open earlier at 10:30am instead. Every day closes at 10:30pm, according to official data checked in November 2026. Check the official page before bank holidays and festive dates in north London.`,
      },
      {
        q: 'Is driving to Wood Green covered by the ULEZ?',
        a: `Yes, the London Ultra Low Emission Zone covers Haringey and every other borough. Use the TfL vehicle checker to see if your car meets the standards. Wood Green sits outside the central Congestion Charge zone around the West End. Parking details near Hollywood Green were not confirmed, so check signs carefully.`,
      },
    ],
  },

  woolwich: {
    h1: "Nando's Woolwich | Address, Opening Times and Directions",
    title: "Nando's Woolwich | Address, Opening Times and Directions",
    keyword: "Nando's Woolwich",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/woolwich', 'https://royalgreenwich.gov.uk/directory_record/1038768/woolwich_-_powis_street_car_park'],
    intro: `Visiting Powis Street needs planning because the street itself is closed to cars. Monday also closes much earlier than other days, which catches evening diners out. This Nando's Woolwich guide gathers the checked address, hours and travel options. Read on for trains, buses, parking and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Woolwich Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits at 50 Powis Street in Woolwich, southeast London, postcode SE18 6LQ. Powis Street is a pedestrian shopping street in the centre of Woolwich.`,
          `Drivers and taxis should stop on nearby roads rather than Powis Street itself. The street map above shows Powis Street and the roads around it.`,
        ],
        table: t('50 Powis Street, Woolwich, London', 'SE18 6LQ', '020 8854 7506'),
      },
      {
        h: 'Delivery and Collection From Powis Street in Woolwich',
        p: [
          `The Nando's app and website take collection orders for many southeast London branches. Search Woolwich in the app to check the Powis Street kitchen today.`,
          `Delivery apps cover much of Royal Greenwich, with fees set by your postcode. Compare dishes on our [dish prices and calories](/) page before ordering from Woolwich.`,
        ],
      },
      {
        h: 'Walking From Woolwich Arsenal Station to Powis Street',
        p: [
          `The official branch page puts Woolwich Arsenal station about seven minutes away on foot. Woolwich Arsenal serves both the DLR and National Rail trains toward central London.`,
          `Head west from the station into the pedestrian shopping streets around Powis Street. Check TfL or National Rail for service changes before setting off.`,
        ],
      },
      {
        h: 'Bus Stops at Beresford Square Near the Restaurant',
        p: [
          `The official branch page lists Beresford Square bus stop about five minutes away on foot. Beresford Square sits beside Woolwich Arsenal station in the town centre.`,
          `Use the TfL journey planner to find which routes serve Beresford Square today. Contactless and Oyster payments work on every London bus serving Woolwich.`,
        ],
      },
      {
        h: 'Driving to Woolwich and London ULEZ Rules',
        p: [
          `Woolwich sits in the Royal Borough of Greenwich, inside the London ULEZ area. Check your vehicle on the TfL checker before you drive into Woolwich.`,
          `Powis Street is pedestrianised, so plan your route to a car park instead. One driver review warns that nearby one way streets can be confusing.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Woolwich',
        p: [
          `The official branch page puts Powis Street car park about six minutes away on foot. The council lists that car park with 68 pay and display bays.`,
          `Royal Greenwich lists the Powis Street car park as open 24 hours a day. Check the council website for current charges before you travel to Woolwich.`,
        ],
      },
      {
        h: 'Is the Woolwich Branch Halal? What to Check Before Visiting',
        p: [
          `The Powis Street restaurant is not on the halal list we publish here. Nando's maintains its own longer official list, which changes from time to time.`,
          `Go to nandos.co.uk/halal to check the current status for the Woolwich restaurant. You can also call 020 8854 7506 to ask the Powis Street team.`,
        ],
      },
      {
        h: 'Woolwich Opening Times on Weekdays and Weekends',
        p: [
          `Monday closes early at 8pm, while Tuesday runs from 11:30am until 10pm. Wednesday to Friday stay open later, until 10:30pm each night at Powis Street.`,
          `Saturday and Sunday run from 11:30am until 10pm, as checked in November 2026. Every day opens at 11:30am, so lunch plans stay simple all week.`,
        ],
      },
      {
        h: 'How to Contact the Woolwich Branch on Powis Street',
        p: [
          `Ring 020 8854 7506 to reach the team at 50 Powis Street. That number is listed on the official Nando's restaurant page for Woolwich.`,
          `Ask about allergens with staff in person, as recipes and suppliers can change. Mention your order name and pickup time if you call about a Woolwich collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Woolwich",
        p: [
          `[Beckton](/locations/beckton/) is the closest alternative, about 1.7 miles from Woolwich in a straight line. Greenwich Peninsula sits about 2.3 miles away on Bugsby's Way.`,
          `The O2 and Eltham branches are each about 2.8 miles from Powis Street. The O2 branch suits visits that include a concert or an arena event.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park near the Woolwich branch?',
        a: `The official branch page puts Powis Street car park about six minutes away. Royal Greenwich lists 68 pay and display bays there, open around the clock. Powis Street itself is pedestrianised, so you cannot drive to the door. Check council charges and ULEZ rules before driving into Woolwich town centre.`,
      },
      {
        q: 'How far is the restaurant from Woolwich Arsenal station?',
        a: `The official branch page lists a walk of about seven minutes from Woolwich Arsenal. That station serves DLR trains and National Rail services through southeast London. Beresford Square bus stop sits about five minutes away on foot as well. Check TfL before travelling, as weekend engineering work can affect services.`,
      },
      {
        q: 'Why does the Woolwich branch close early on Monday?',
        a: `Official data checked in November 2026 shows Monday closing at 8pm. The reason for the shorter Monday hours is not given on any public listings. Tuesday runs until 10pm, and Wednesday to Friday run until 10:30pm. Plan Monday evening meals early, or visit the Beckton branch about 1.7 miles away instead.`,
      },
    ],
  },

  worcester: {
    h1: "Nando's Worcester | Address, Opening Times and Directions",
    title: "Nando's Worcester | Address, Opening Times and Directions",
    keyword: "Nando's Worcester",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/worcester', 'https://www.nandos.ie/restaurants/worcester'],
    intro: `A meal near Worcester Cathedral gets harder when Sunday hours end so early. Picking the right station and car park also saves a longer walk. This Nando's Worcester guide gathers the checked address, opening hours and travel details. Read on for stations, buses, parking and nearby branches before your visit.`,
    sections: [
      {
        h: 'Where Is the Worcester Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits at 55 to 59 Friar Street in Worcester city centre. Enter the postcode WR1 2NA into your sat nav or taxi booking app.`,
          `Friar Street lies in the historic part of the city near Worcester Cathedral. The street map above shows Friar Street and the surrounding old city roads.`,
        ],
        table: t('55 to 59 Friar Street, Worcester', 'WR1 2NA', '01905 731797'),
      },
      {
        h: 'Delivery and Collection From Friar Street in Worcester',
        p: [
          `Nando's runs collection orders through its app and website for many branches. Search Worcester in the app to see the Friar Street options today.`,
          `Delivery apps may cover your Worcester address, with fees based on your postcode. Browse our [full price list](/) to compare dishes and calories before you order online.`,
        ],
      },
      {
        h: 'Walking From Worcester Foregate Street and Shrub Hill Stations',
        p: [
          `The official branch page puts Worcester Foregate Street station about ten minutes away on foot. Worcester Shrub Hill station is listed as about twenty minutes away instead.`,
          `Foregate Street usually suits visitors heading for Friar Street in the old city. Check National Rail for train times and engineering works before travelling.`,
        ],
      },
      {
        h: 'Bus Stops Near Friar Street and Worcester Cathedral',
        p: [
          `The official branch page lists the Cathedral bus stop about two minutes away on foot. That stop sits close to Worcester Cathedral in the city centre.`,
          `Traveline West Midlands shows which routes call at the Cathedral stop today. Check timetables before evening trips, as late services can run less often.`,
        ],
      },
      {
        h: 'Driving Into Worcester City Centre',
        p: [
          `Drivers heading for Friar Street should aim for the Cathedral Square area of Worcester. Follow city centre signs and use WR1 2NA to reach the right streets.`,
          `Worcester city centre has no clean air charge confirmed for this guide. Expect busier roads on Saturdays and during events near the cathedral.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Worcester',
        p: [
          `The official branch page says the restaurant is sixty seconds from NCP Cathedral Square. That makes the NCP the closest car park named by Nando's for Friar Street.`,
          `Charges and opening hours for the NCP were not confirmed for this guide. Check the NCP website or app before you arrive in Worcester.`,
        ],
      },
      {
        h: 'Is the Worcester Branch Halal? What to Check Before Visiting',
        p: [
          `The Friar Street restaurant does not appear on our site's own halal list. Nando's publishes a longer official list, and that list changes over time.`,
          `Check nandos.co.uk/halal for the current status of the Worcester city branch on Friar Street. Staff on 01905 731797 can also answer your questions before you visit.`,
        ],
      },
      {
        h: 'Worcester Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am until 10pm at the Friar Street restaurant. Wednesday to Friday stay open later, from 11:30am until 10:30pm each night.`,
          `Saturday runs until 10pm, while Sunday closes early at 4pm, as checked in November 2026. Plan Sunday visits for lunchtime rather than the evening in Worcester.`,
        ],
      },
      {
        h: 'How to Contact the Worcester Branch on Friar Street',
        p: [
          `Phone 01905 731797 to reach the team at the Friar Street restaurant. That number appears on the official Nando's page for the Worcester branch.`,
          `Ask staff about allergens in person, since recipes and suppliers can change. Have your order name and pickup time ready if you call about a Worcester collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Worcester",
        p: [
          `[Kidderminster](/locations/kidderminster/) is the closest alternative, about 13.7 miles from Worcester in a straight line. Redditch sits about 14.1 miles away inside the Kingfisher Shopping Centre.`,
          `Cheltenham is about 20.6 miles away at The Brewery Quarter on St Margaret's Road. Merry Hill is about 20.8 miles away in the West Midlands.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Which station is closest to the Worcester branch?',
        a: `Worcester Foregate Street is the closer station, about ten minutes away on foot. Worcester Shrub Hill station is listed as about twenty minutes from Friar Street. The Cathedral bus stop sits only about two minutes from the restaurant. Check National Rail for train times and engineering works before you travel into Worcester.`,
      },
      {
        q: 'Where can I park near Friar Street in Worcester?',
        a: `The official branch page says NCP Cathedral Square is sixty seconds away. That is the only car park named by Nando's for the Friar Street branch. Charges and opening hours for the NCP were not confirmed during research. Check the NCP app or website for prices before you drive into Worcester.`,
      },
      {
        q: 'What time does the Worcester branch close on Sunday?',
        a: `The Worcester branch closes at 4pm on Sunday, according to official data. Sunday opening starts at 11:30am at Friar Street, matching every other day of the week. Weekday evenings stay open until 10pm or 10:30pm depending on the day. Kidderminster and Redditch are the closest alternatives for later Sunday evening meals.`,
      },
    ],
  },

  'worcester-park': {
    h1: "Nando's Worcester Park | Address, Opening Times and Directions",
    title: "Nando's Worcester Park | Address, Opening Times and Directions",
    keyword: "Nando's Worcester Park",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/worcester-park', 'https://www.foodhygieneratings.org.uk/nandos-kt4-8hx'],
    intro: `Central Road gets busy, and Sunday hours end earlier than many diners expect. Parking details near the high street are also hard to pin down online. This Nando's Worcester Park guide gathers the checked address, hours and travel options. Read on for trains, buses and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Worcester Park Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits at 82 to 86 Central Road in Worcester Park, southwest London. Enter the postcode KT4 8HX into your sat nav before setting off.`,
          `Central Road is the main shopping street running through Worcester Park. The street map above shows Central Road and the side streets around it.`,
        ],
        table: t('82 to 86 Central Road, Worcester Park, London', 'KT4 8HX', '01905 958932'),
      },
      {
        h: 'Delivery and Collection From Central Road in Worcester Park',
        p: [
          `Collection orders work through the Nando's app and website at many branches. Search Worcester Park in the app to see the Central Road options today.`,
          `Delivery apps may serve your street, and fees depend on your exact postcode. Look through our [Nando's food prices](/) page to compare dishes before you order.`,
        ],
      },
      {
        h: 'Walking From Worcester Park Station to Central Road',
        p: [
          `The official branch page puts Worcester Park station about seven minutes away on foot. Trains at the station run on the line toward London Waterloo.`,
          `Follow the map above for the walk from the station along Central Road. Check National Rail for train times and planned engineering work before you travel.`,
        ],
      },
      {
        h: 'Bus Travel Along Central Road in Worcester Park',
        p: [
          `London buses serve Central Road, though route numbers were not confirmed for this guide. The TfL journey planner shows the closest stop to postcode KT4 8HX.`,
          `Contactless and Oyster payments work on every TfL bus through Worcester Park. Check live arrivals in the TfL Go app before you leave home.`,
        ],
      },
      {
        h: 'Driving to Worcester Park and London ULEZ Rules',
        p: [
          `Worcester Park lies inside Greater London, where the ULEZ covers every borough. Check your vehicle on the TfL ULEZ checker before driving to Central Road.`,
          `The area sits far outside the central Congestion Charge zone in London. Expect slower traffic along Central Road at school run times and on busy weekends.`,
        ],
      },
      {
        h: 'Parking Options Around Central Road in Worcester Park',
        p: [
          `No official parking details were confirmed for the Central Road restaurant during research. An older diner review mentions a supermarket car park nearby, but terms may have changed.`,
          `Read any tariff signs carefully before leaving your car in Worcester Park. The train often suits visits better than driving at busy times.`,
        ],
      },
      {
        h: 'Is the Worcester Park Branch Halal? What to Check',
        p: [
          `The Central Road restaurant does not feature on the halal list on this site. Nando's keeps a longer official list, which it updates over time.`,
          `Visit nandos.co.uk/halal to confirm the current status for the Worcester Park restaurant. Staff can also answer your questions when you call the Central Road restaurant ahead.`,
        ],
      },
      {
        h: 'Worcester Park Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday opening runs from 11:30am until 10pm on Central Road each week. Wednesday to Friday stay open until 10:30pm each night, starting at 11:30am too.`,
          `Saturday closes at 10pm, while Sunday ends earlier at 6pm, as checked in November 2026. Plan Sunday dinners early when visiting the Worcester Park restaurant.`,
        ],
      },
      {
        h: 'How to Contact the Worcester Park Branch',
        p: [
          `Our branch data lists 01905 958932 as the phone number for the Central Road restaurant. That number uses a Worcester area code, so check the official page if calls fail.`,
          `Ask about allergens in person, since recipes and suppliers can change over time. Keep your order name ready when calling about a collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Worcester Park",
        p: [
          `[Sutton Oldfields Road](/locations/sutton-oldfields-road/) is the closest alternative, about 1.5 miles away. New Malden sits about 1.6 miles away on New Malden High Street.`,
          `Sutton High Street is about 2.4 miles away in Sutton town centre. Epsom is about 3.3 miles away at Oaks Square in Surrey, in a straight line.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How far is the restaurant from Worcester Park station?',
        a: `The official branch page lists a walk of about seven minutes from the station. Trains from Worcester Park run on the line toward London Waterloo. Use the map on this page to follow Central Road from the station building. Check National Rail for weekend engineering works before you travel to Worcester Park.`,
      },
      {
        q: 'What time does the Worcester Park branch close on Sunday?',
        a: `The Central Road restaurant closes at 6pm on Sunday, according to official branch data. Sunday opening on Central Road starts at 11:30am, the same as every other day. Weekday evenings run until 10pm or 10:30pm depending on the day. Sutton and New Malden branches nearby may suit later Sunday evening meals instead.`,
      },
      {
        q: 'Is there parking at the Worcester Park branch?',
        a: `No official parking details were confirmed for the Central Road restaurant. An older diner review mentions a supermarket car park a few minutes away. Terms at that car park may have changed since then, so check signs on arrival. Worcester Park station sits about seven minutes away for train travellers instead.`,
      },
    ],
  },

  worthing: {
    h1: "Nando's Worthing | Address, Opening Times and Directions",
    title: "Nando's Worthing | Address, Opening Times and Directions",
    keyword: "Nando's Worthing",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/worthing', 'https://www.nandos.co.uk/blog/new-opening-worthing', 'https://www.adur-worthing.gov.uk/parking/worthing-car-parks/'],
    intro: `A seaside town centre meal gets harder when car parks fill on sunny weekends. Sunday closing at 6pm also catches out diners planning a late visit. This Nando's Worthing guide gathers the checked address, opening hours and parking details. Read on for coastal trains, buses and nearby branches first.`,
    sections: [
      {
        h: 'Where Is the Worthing Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits in Units 1 and 2 of the Montague Centre in Worthing. Use the postcode BN11 1YJ for sat nav, taxis and delivery riders.`,
          `The Montague Centre lies in the main shopping area of Worthing town centre. The street map above shows the centre and the roads that lead there.`,
        ],
        table: t('Units 1 and 2, Montague Centre, Worthing', 'BN11 1YJ', '01903 252573'),
      },
      {
        h: 'Delivery and Collection From the Montague Centre in Worthing',
        p: [
          `The Nando's app and website handle collection orders for many coastal branches. Search Worthing in the app to see the Montague Centre options today.`,
          `Delivery apps may reach your Worthing address, with fees set by your postcode. Check our [menu prices guide](/) to compare dishes and calories before choosing your order.`,
        ],
      },
      {
        h: 'Walking From Worthing Station to the Montague Centre',
        p: [
          `The official branch page puts Worthing station about fifteen minutes away on foot. A Nando's blog post gives a similar figure of about sixteen minutes.`,
          `Head south from the station toward the town centre shops and the seafront. Check National Rail for Southern train times and engineering works before you travel.`,
        ],
      },
      {
        h: 'Bus Travel Into Worthing Town Centre',
        p: [
          `Local buses serve Worthing town centre, a short walk from the Montague Centre. Route numbers were not confirmed for this guide, so check before travelling.`,
          `Adur and Worthing Council publishes a guide to getting into the town centre. Traveline South East also plans bus journeys across Worthing and the rest of West Sussex.`,
        ],
      },
      {
        h: 'Driving to Worthing and the Montague Quarter',
        p: [
          `Drivers should aim for the Montague Quarter car park, the closest one named by Nando's. Follow town centre signs once you reach Worthing by road from the A27.`,
          `Summer weekends bring more visitors to the seafront and town centre streets. Allow extra time to find a space on warm Saturday afternoons.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Worthing',
        p: [
          `The official branch page puts Montague Quarter car park about two minutes away on foot. A Nando's blog post mentions around 200 spaces at Montague Quarter.`,
          `The High Street multi storey is listed as about seven minutes away instead. Check council or operator signs for current charges when you arrive.`,
        ],
      },
      {
        h: 'Is the Worthing Branch Halal? What to Check Before Visiting',
        p: [
          `The Montague Centre restaurant is not on the halal list kept on our site. Nando's keeps a longer official list and changes it from time to time.`,
          `See nandos.co.uk/halal for the current status of the Worthing town branch. Staff on 01903 252573 can also help with questions before you visit the restaurant.`,
        ],
      },
      {
        h: 'Worthing Opening Times on Weekdays and Weekends',
        p: [
          `Every day opens at 11am at the Montague Centre, based on official data. Monday and Tuesday close at 10pm, while Wednesday to Friday close at 10:30pm.`,
          `Saturday closes at 10pm, and Sunday ends earlier at 6pm, as checked in November 2026. Plan Sunday visits around lunch or late afternoon in Worthing.`,
        ],
      },
      {
        h: 'How to Contact the Worthing Branch at the Montague Centre',
        p: [
          `Call 01903 252573 to reach the team at the Montague Centre restaurant directly. The number is listed on the official Nando's page for Worthing.`,
          `Ask staff about allergens in person, as recipes and suppliers can change. Mention your order name and pickup time if you ring about a Worthing collection order.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Worthing",
        p: [
          `[Hove](/locations/hove/) is the closest alternative, about 8.9 miles from Worthing in a straight line. Brighton Duke Street sits about 10.0 miles away in central Brighton.`,
          `Brighton London Road is about 10.4 miles away on London Road in Brighton. Brighton Marina is about 11.8 miles away on The Waterfront by the sea.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is the closest car park to the Worthing branch?',
        a: `The official branch page names Montague Quarter car park, about two minutes away. A Nando's blog post mentions around 200 spaces at that Montague Quarter car park. The High Street multi storey sits about seven minutes away on foot. Check current charges on the council or operator signs before parking in Worthing.`,
      },
      {
        q: 'How long is the walk from Worthing station?',
        a: `The official branch page lists a walk of about fifteen minutes from the station. A Nando's blog post puts the same walk at about sixteen minutes. Head south from the station toward the town centre and the Montague Centre. Check Southern train times on National Rail before you travel to Worthing.`,
      },
      {
        q: 'What time does the Worthing branch close on Sunday?',
        a: `The Montague Centre restaurant closes at 6pm on Sunday, according to official data. Sunday opening starts at 11am, the same time as every other day. Weekday evenings at the Montague Centre run until 10pm or 10:30pm by day. Hove sits about 8.9 miles away for anyone wanting a later Sunday meal.`,
      },
    ],
  },

  wrexham: {
    h1: "Nando's Wrexham | Address, Opening Times and Directions",
    title: "Nando's Wrexham | Address, Opening Times and Directions",
    keyword: "Nando's Wrexham",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/wrexham', 'https://www.yourparkingspace.co.uk/wrexham/eagles-meadow-parking', 'https://news.wrexham.gov.uk/visiting-wrexham-what-to-do-and-where-to-go/'],
    intro: `Match days and busy weekends make Wrexham town centre trickier for a relaxed meal. Finding the right car park at Eagles Meadow saves time on arrival. This Nando's Wrexham guide gathers the checked address, opening hours and travel details. Read on for trains, parking and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Wrexham Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits inside Eagles Meadow Shopping Centre on Smithfield Road, Wrexham. Enter the postcode LL13 8DB into your sat nav before you leave home.`,
          `Eagles Meadow lies on the southern edge of Wrexham town centre in north Wales. The street map above shows Eagles Meadow and the nearby Wrexham roads.`,
        ],
        table: t('Eagles Meadow Shopping Centre, Smithfield Road, Wrexham', 'LL13 8DB', '01978 266144'),
      },
      {
        h: 'Delivery and Collection From Eagles Meadow in Wrexham',
        p: [
          `Nando's takes collection orders through its app and website at many Welsh branches. Search Wrexham in the app to see the Eagles Meadow options today.`,
          `Delivery apps may cover your Wrexham address, with fees based on your postcode. Explore our [Nando's dishes and prices](/) page to compare calories before you order.`,
        ],
      },
      {
        h: 'Walking From Wrexham Central Station to Eagles Meadow',
        p: [
          `Wrexham Central station is the closest railway stop to the Eagles Meadow centre. One parking guide puts the walk from the station at about ten minutes.`,
          `Wrexham General station serves more routes but sits further from Eagles Meadow shopping centre. Check Transport for Wales train times before travelling to either Wrexham station.`,
        ],
      },
      {
        h: 'Bus Travel Into Wrexham Town Centre',
        p: [
          `Local buses serve Wrexham town centre, within walking distance of the Eagles Meadow centre. Route numbers were not confirmed for this Wrexham guide, so check them before you travel.`,
          `Traveline Cymru plans bus journeys across Wrexham and the wider north Wales area. Check evening timetables before relying on a late bus home.`,
        ],
      },
      {
        h: 'Driving to Eagles Meadow on Smithfield Road',
        p: [
          `Drivers reach Eagles Meadow from Smithfield Road on the edge of the town centre. Parking listings say the car park is busiest at weekends and on weekday afternoons.`,
          `Football match days at the nearby Racecourse Ground can add traffic around Wrexham. Plan extra time when a home fixture is on the calendar.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Wrexham',
        p: [
          `Parking listings describe the Eagles Meadow car park with around 970 spaces, including disabled bays. The car park postcode LL13 8AX may help when using sat nav.`,
          `Charges were not confirmed for this guide, so read the tariff signs. Weekend afternoons may fill the car park faster than weekday mornings.`,
        ],
      },
      {
        h: 'Is the Wrexham Branch Halal? What to Check Before Visiting',
        p: [
          `The Eagles Meadow restaurant does not appear on the halal list we publish. Nando's publishes its own longer official list, updated by the company from time to time.`,
          `Check nandos.co.uk/halal for the latest status of the Wrexham town branch at Eagles Meadow. You can also call 01978 266144 and ask the Eagles Meadow staff directly.`,
        ],
      },
      {
        h: 'Wrexham Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am until 10pm at the Eagles Meadow restaurant. Wednesday to Friday open at 11:30am and stay open later, closing at 10:30pm each night.`,
          `Saturday and Sunday both run from 11:30am until 10pm, as checked in November 2026. Sunday keeps full evening hours here, unlike many other branches.`,
        ],
      },
      {
        h: 'How to Contact the Wrexham Branch at Eagles Meadow',
        p: [
          `Ring 01978 266144 to reach the team at Eagles Meadow in Wrexham. The number comes from the official Nando's page for this branch.`,
          `Ask about allergens with staff in person, since recipes and suppliers can change. Keep your order name and pickup time handy if you call about a Wrexham collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Wrexham",
        p: [
          `[Broughton Park](/locations/broughton-park/) is the closest alternative, about 8.5 miles from Wrexham in a straight line. Chester sits about 10.8 miles away on Bridge Street in the city centre.`,
          `Cheshire Oaks is about 15.8 miles away at the outlet village in Ellesmere Port. Bromborough is about 20.5 miles away at The Croft Retail and Leisure Park.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there parking at Eagles Meadow in Wrexham?',
        a: `Yes, parking listings describe an Eagles Meadow car park with around 970 spaces. Disabled bays are included in that total, according to the same parking listings. Charges were not confirmed for this guide, so check the signs carefully. The Eagles Meadow car park is busiest at weekends and on weekday afternoons.`,
      },
      {
        q: 'Which station is closest to Eagles Meadow?',
        a: `Wrexham Central station is the closest railway stop to Eagles Meadow. One parking guide puts the walk to Eagles Meadow at about ten minutes on foot. Wrexham General station serves more routes but sits further from the centre. Check Transport for Wales for train times and engineering works before you travel.`,
      },
      {
        q: 'Is the Wrexham branch open late on Sunday?',
        a: `Yes, Sunday runs from 11:30am until 10pm at the Eagles Meadow restaurant. That matches Saturday, Monday and Tuesday, according to official data from November 2026. Wednesday to Friday stay open a little later, until 10:30pm each night. Check the official Nando's page before bank holidays, when Wrexham opening hours can change.`,
      },
    ],
  },

  yate: {
    h1: "Nando's Yate | Address, Opening Times and Directions",
    title: "Nando's Yate | Address, Opening Times and Directions",
    keyword: "Nando's Yate",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/yate', 'https://yateshoppingcentre.co.uk/Centre-Information', 'https://www.firstbus.co.uk/yatePR'],
    intro: `Shopping centre meals in Yate get harder when Sunday hours end at 6pm. Knowing where to park and catch a bus saves time. This Nando's Yate guide gathers the checked address, opening hours and travel options. Read on for trains, Park and Ride and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Yate Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits in Unit R2 of Yate Shopping Centre on Link Road. Enter the postcode BS37 4AS into your sat nav before setting off.`,
          `Yate lies northeast of Bristol in South Gloucestershire, with the shopping centre at its heart. The street map above shows the centre and nearby roads.`,
        ],
        table: t('Unit R2, Yate Shopping Centre, Link Road, Yate', 'BS37 4AS', '01454 312504'),
      },
      {
        h: 'Delivery and Collection From Yate Shopping Centre',
        p: [
          `Collection orders run through the Nando's app and website at many branches. Search Yate in the app to see the Link Road kitchen options today.`,
          `Delivery apps may cover your Yate address, with fees based on your postcode. Use our [Nando's UK price guide](/) to compare dishes and calories before ordering.`,
        ],
      },
      {
        h: 'Walking From Yate Station to the Shopping Centre',
        p: [
          `Yate station sits a short walk from the shopping centre through the town centre. Exact walking times were not confirmed, so use the map above.`,
          `Trains at Yate link the town with Bristol and Gloucester on the main line. Check National Rail for Yate train times and engineering works before you travel.`,
        ],
      },
      {
        h: 'Bus Stops and Park and Ride in Yate',
        p: [
          `Local listings mention a Yate Shopping Centre bus stop close to Link Road. Regular buses also connect Yate with Bristol city centre, according to local sources.`,
          `Yate Park and Ride offers free parking for people catching the bus into Bristol. Check First Bus for current routes and times before travelling.`,
        ],
      },
      {
        h: 'Driving to Yate and Using the Park and Ride',
        p: [
          `Yate Park and Ride sits just off the A432 Badminton Road beside the council offices. It offers 198 car spaces, electric charging points and 40 cycle stands.`,
          `Drivers heading straight for the shops should follow signs for Yate Shopping Centre. Use the postcode BS37 4AS to reach Link Road directly.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Yate',
        p: [
          `Yate Shopping Centre lists 49 disabled parking spaces around the centre for visitors. Those bays give easy access to the mall and its restaurants, according to the centre.`,
          `General parking charges and time limits were not confirmed for this guide. Read the signs at each car park entrance before leaving your car.`,
        ],
      },
      {
        h: 'Is the Yate Branch Halal? What to Check Before Visiting',
        p: [
          `The Link Road restaurant is not listed on the halal list on this site. Nando's keeps its own longer official list and updates it regularly.`,
          `Go to nandos.co.uk/halal for the current position on the Yate shopping centre branch. Staff on 01454 312504 can also answer questions before you travel to Yate.`,
        ],
      },
      {
        h: 'Yate Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday open from 11:30am until 10pm at the Yate Shopping Centre restaurant. Wednesday to Friday stay open until 10:30pm, starting at 11:30am.`,
          `Saturday runs until 10pm, and Sunday closes at 6pm, as checked in November 2026. Plan Sunday visits for lunch or early evening when eating out in Yate.`,
        ],
      },
      {
        h: 'How to Contact the Yate Branch on Link Road',
        p: [
          `Call 01454 312504 to reach the team at Yate Shopping Centre. That number appears on the official Nando's page for the Yate restaurant.`,
          `Ask Yate staff about allergens in person, as recipes and suppliers can change over time. Have your order details ready when you call about a Link Road collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Yate",
        p: [
          `[Bristol Abbey Wood](/locations/bristol-abbey-wood/) is the closest alternative, about 6.9 miles away in a straight line. Bristol Aspects Leisure Park sits about 7.3 miles away in Longwell Green.`,
          `Bristol Cribbs Mall is about 8.1 miles away at Cribbs Causeway. Bristol Cribbs Venue is about 8.4 miles away on Merlin Road in Patchway.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there disabled parking at Yate Shopping Centre?',
        a: `Yes, the shopping centre lists 49 disabled parking spaces around the site. Those bays give easy access to the mall and the Link Road restaurant. General parking charges and time limits were not confirmed for this guide. Read the signs at each Yate car park entrance before leaving your car there.`,
      },
      {
        q: 'Can I use Yate Park and Ride to reach the restaurant?',
        a: `Yate Park and Ride mainly serves people catching the bus into Bristol. It sits just off the A432 Badminton Road beside the council offices. Parking there is free for people using the bus, according to First Bus. Drivers visiting the shops and restaurant should use the shopping centre car parks instead.`,
      },
      {
        q: 'What time does the Yate branch close on Sunday?',
        a: `The Yate restaurant closes at 6pm on Sunday, according to official data. Sunday opening starts at 11:30am, the same as every other day. Weekday evenings in Yate stay open until 10pm or 10:30pm, depending on the day. Bristol branches nearby may suit later Sunday meals, so check their opening hours first.`,
      },
    ],
  },

  yeovil: {
    h1: "Nando's Yeovil | Address, Opening Times and Directions",
    title: "Nando's Yeovil | Address, Opening Times and Directions",
    keyword: "Nando's Yeovil",
    secondary: [],
    sources: ['https://nandos.co.uk/restaurants/yeovil', 'https://somerset.gov.uk/locations/south-street-car-park-yeovil', 'https://www.somerset.gov.uk/locations/market-car-park-yeovil/'],
    intro: `A Somerset town centre meal needs planning when Sunday closing comes at 5pm. Council car parks nearby also have short stay rules to keep in mind. This Nando's Yeovil guide gathers the checked address, opening hours and parking details. Read on for rail, buses and nearby branches before you go.`,
    sections: [
      {
        h: 'Where Is the Yeovil Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits in Unit 3 of Key Market House on Old Station Road, Yeovil. Use the postcode BA20 1NB for sat nav and taxi bookings.`,
          `One directory places the restaurant opposite the Cineworld cinema in Yeovil town centre. The street map above shows Old Station Road and its surroundings.`,
        ],
        table: t('Unit 3, Key Market House, Old Station Road, Yeovil', 'BA20 1NB', '01935 415782'),
      },
      {
        h: 'Delivery and Collection From Old Station Road in Yeovil',
        p: [
          `The Nando's app and website take collection orders at many West Country branches. Search Yeovil in the app to see the Old Station Road options.`,
          `Delivery apps may serve your Yeovil address, with fees based on your postcode. Check our [chicken menu prices](/) before you decide what to order in Yeovil.`,
        ],
      },
      {
        h: 'Arriving by Train at Yeovil Pen Mill or Junction',
        p: [
          `Yeovil has two stations, Pen Mill and Yeovil Junction, on different railway lines. Walking times to Old Station Road were not confirmed for this guide.`,
          `Pen Mill sits closer to the town centre than Yeovil Junction does. Check National Rail for Yeovil train times and any engineering works before travelling.`,
        ],
      },
      {
        h: 'Bus Travel Into Yeovil Town Centre',
        p: [
          `Local buses serve Yeovil town centre, a short walk from Old Station Road. Route numbers for Yeovil were not confirmed for this guide, so check before travelling.`,
          `Traveline South West plans bus journeys across Somerset and nearby counties. Evening services in Somerset can run less often, so check the last bus home.`,
        ],
      },
      {
        h: 'Driving Into Yeovil Town Centre',
        p: [
          `Drivers heading for Old Station Road should follow signs for Yeovil town centre. Somerset Council runs several short stay car parks close to South Street.`,
          `Use the postcode BA20 1NB to reach the right part of town. Allow extra time on Saturdays, when Yeovil town centre roads can get much busier.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s Yeovil',
        p: [
          `South Street car park is a short stay pay and display site, open 24 hours. Somerset Council lists no height restriction there, which suits taller vehicles.`,
          `Market car park on South Street also offers short stay parking around the clock. Check current tariffs on the Somerset Council website before travelling.`,
        ],
      },
      {
        h: 'Is the Yeovil Branch Halal? What to Check Before Visiting',
        p: [
          `The Old Station Road restaurant is not part of the halal list on this site. Nando's publishes a longer official list that changes from time to time.`,
          `See nandos.co.uk/halal for the current status of the Yeovil town branch. Staff on 01935 415782 can also help with questions before your visit to Yeovil.`,
        ],
      },
      {
        h: 'Yeovil Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am until 10pm at Key Market House. Wednesday to Friday open at 11:30am too and stay open later, until 10:30pm each evening.`,
          `Saturday closes at 10pm, while Sunday ends at 5pm, as checked in November 2026. Plan Sunday meals for lunchtime when visiting the Yeovil restaurant.`,
        ],
      },
      {
        h: 'How to Contact the Yeovil Branch on Old Station Road',
        p: [
          `Phone 01935 415782 to reach the team at Key Market House in Yeovil. The number is listed on the official Nando's page for this branch.`,
          `Ask Yeovil staff about allergens in person, since recipes and suppliers can change. Mention your order name and pickup time if you call about a Yeovil collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Yeovil",
        p: [
          `[Dorchester](/locations/dorchester/) is the closest alternative, about 17.9 miles from Yeovil in a straight line. Bridgwater sits about 21.0 miles away at Northgate Yard in the town centre.`,
          `Taunton is about 21.4 miles away on North Street in the town centre. Trowbridge is about 31.7 miles away at St Stephen's Place in Wiltshire.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I park near the Yeovil branch?',
        a: `South Street car park offers short stay pay and display parking around the clock. Somerset Council lists no height restriction there, which helps drivers of taller vehicles. Market car park on South Street also offers short stay parking all day. Check current tariffs on the Somerset Council website before you drive to Yeovil.`,
      },
      {
        q: 'Which Yeovil station is closer to the town centre?',
        a: `Yeovil Pen Mill sits closer to the town centre than Yeovil Junction. Walking times to Old Station Road were not confirmed during our research for this guide. Use the map on this page to plan the route from either station. Check National Rail for train times and engineering works before travelling into Somerset.`,
      },
      {
        q: 'What time does the Yeovil branch close on Sunday?',
        a: `The Yeovil restaurant closes at 5pm on Sunday, according to official branch data. Sunday opening starts at 11:30am, the same time as every other day there. Weekday evenings at Key Market House stay open until 10pm or 10:30pm. Dorchester is the nearest alternative, about 17.9 miles away in a straight line.`,
      },
    ],
  },

  york: {
    h1: "Nando's York City Centre | Address, Opening Times and Directions",
    title: "Nando's York City Centre | Address, Opening Times and Directions",
    keyword: "Nando's York City Centre",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/york', 'https://www.yorkshire.com/york/food-drink/restaurants/nandos-york-city-centre', 'https://en.wikipedia.org/wiki/York_park_and_ride'],
    intro: `Historic streets and pedestrian zones make driving to central York harder than expected. Sunday closing at 4pm also catches out visitors planning an evening meal. This Nando's York City Centre guide gathers the checked address, hours and travel options. Read on for trains, Park and Ride and nearby branches.`,
    sections: [
      {
        h: 'Where Is the York City Centre Branch? Address, Postcode and Map',
        p: [
          `The restaurant sits at 12 High Ousegate in the centre of York. Enter the postcode YO1 8RZ to find the street on a map app.`,
          `High Ousegate is a pedestrianised street, so you cannot drive right up to the door. The street map above shows High Ousegate and the nearby streets.`,
        ],
        table: t('12 High Ousegate, York', 'YO1 8RZ', '01904 679103'),
      },
      {
        h: 'Delivery and Collection From High Ousegate in York',
        p: [
          `The Nando's app and website handle collection orders for many Yorkshire branches. Search York in the app and choose the High Ousegate restaurant.`,
          `Delivery apps may reach your York address, and fees depend on your postcode. Check our [menu calories guide](/) to compare dishes and prices before you choose your order.`,
        ],
      },
      {
        h: 'Walking From York Station to High Ousegate',
        p: [
          `The official branch page puts York station about fifteen minutes away on foot. The walking route crosses the River Ouse into the historic city centre streets of York.`,
          `York station serves LNER, CrossCountry, TransPennine Express and Northern trains. Check National Rail for train times and engineering works before travelling into York.`,
        ],
      },
      {
        h: 'Buses and Park and Ride Into Central York',
        p: [
          `York runs a Park and Ride network with several sites around the outer ring road. Park and Ride buses bring visitors close to the historic city centre.`,
          `First Bus publishes current Park and Ride routes and fares on its website. Local city buses also serve the centre, so check timetables first.`,
        ],
      },
      {
        h: 'Driving Into York and the Pedestrian Zone',
        p: [
          `High Ousegate sits inside the pedestrianised core of York, closed to most traffic. Drivers should park outside the centre or use a Park and Ride site.`,
          `City centre roads get busy at weekends and during major events and races. Allow extra time when driving into York on Saturdays and bank holiday weekends.`,
        ],
      },
      {
        h: 'Parking Options for the High Ousegate Restaurant',
        p: [
          `No official parking details were confirmed for the High Ousegate restaurant during research. City of York Council runs several central car parks, including Nunnery Lane.`,
          `Walking times from those car parks to High Ousegate were not confirmed. Park and Ride often suits visitors who want to avoid driving through central York.`,
        ],
      },
      {
        h: 'Is the York City Centre Branch Halal? What to Check',
        p: [
          `The High Ousegate restaurant does not appear on the halal list on our site. Nando's maintains its own longer official list, updated from time to time.`,
          `Check nandos.co.uk/halal for the current status of the York city centre branch. Staff on 01904 679103 can also answer questions before you head into York.`,
        ],
      },
      {
        h: 'York City Centre Opening Times on Weekdays and Weekends',
        p: [
          `Monday and Tuesday run from 11:30am until 10pm at the High Ousegate restaurant. Wednesday opens at 11:30am, while Thursday and Friday open at 11am instead.`,
          `Wednesday to Friday close at 10:30pm, and Saturday runs from 11am until 10pm. Sunday opens at 11:30am and closes early at 4pm, as checked in November 2026.`,
        ],
      },
      {
        h: 'How to Contact the York City Centre Branch',
        p: [
          `Ring 01904 679103 to reach the team at 12 High Ousegate in York. The number appears on the official Nando's page for the city centre branch.`,
          `Ask about allergens with York staff in person, as recipes and suppliers can change. Have your order name ready if you call about a High Ousegate collection.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near York City Centre",
        p: [
          `[York Vangarde Monks Cross](/locations/york-vangarde-monks-cross/) is the closest alternative, about 2.1 miles away. Leeds Thorpe Park sits about 17.8 miles away in a straight line.`,
          `Harrogate is about 18.9 miles away on Parliament Street in the spa town. Castleford is about 20.2 miles away at Xscape on Colorado Way in West Yorkshire.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I drive to the York City Centre branch?',
        a: `High Ousegate is pedestrianised, so you cannot drive right up to the restaurant. Park outside the historic core or use one of the Park and Ride sites. City of York Council runs central car parks such as Nunnery Lane. Walking times from those car parks were not confirmed during research.`,
      },
      {
        q: 'How far is High Ousegate from York station?',
        a: `The official branch page lists a walk of about fifteen minutes from York station. The route crosses the River Ouse into the historic centre of the city. LNER, CrossCountry, TransPennine Express and Northern trains all call at York. Check National Rail for train times and engineering works before you travel to York.`,
      },
      {
        q: 'What time does the York City Centre branch close on Sunday?',
        a: `The High Ousegate restaurant closes at 4pm on Sunday, according to official data. Sunday opening starts at 11:30am, giving a short window for lunch visits. Weekday evenings at High Ousegate stay open until 10pm or 10:30pm by day. The Vangarde branch also closes at 4pm on Sunday, so plan Sunday visits ahead.`,
      },
    ],
  },

  'york-vangarde-monks-cross': {
    h1: "Nando's York Vangarde Monks Cross | Address, Opening Times and Directions",
    title: "Nando's York Vangarde Monks Cross | Address, Opening Times and Directions",
    keyword: "Nando's York Vangarde Monks Cross",
    secondary: [],
    sources: ['https://www.nandos.co.uk/restaurants/york-vangarde-monks-cross', 'https://www.openingtimesin.uk/nandos-york-vangarde-monks-cross', 'https://firstbus.co.uk/york/routes-and-maps/york-park-ride/monks-cross-park-ride'],
    intro: `Retail park rules and short Sunday hours can complicate a meal at Monks Cross. Time limits in shopping park car parks need watching during longer visits. This Nando's York Vangarde Monks Cross guide gathers the checked address, hours and directions. Read on for Park and Ride and bus route details.`,
    sections: [
      {
        h: 'Where Is the Vangarde Monks Cross Branch? Address and Map',
        p: [
          `The restaurant sits on Vangarde Shopping Park, Vangarde Way, on the northern edge of York. Enter the postcode YO32 9AE into your sat nav before leaving.`,
          `Vangarde sits beside the Monks Cross shopping area near the York outer ring road. The street map above shows the shopping park and access roads.`,
        ],
        table: t('Vangarde Shopping Park, Vangarde Way, York', 'YO32 9AE', '01904 621563'),
      },
      {
        h: 'Delivery and Collection From Vangarde Shopping Park',
        p: [
          `Collection orders for Monks Cross run through the Nando's app and website. Choose the Vangarde Monks Cross restaurant, not the city centre one, when ordering.`,
          `Delivery apps may reach your York address, and fees vary with your exact postcode. Look at our [Nando's calorie and price list](/) before ordering from Vangarde today.`,
        ],
      },
      {
        h: 'Walking From the Monks Cross Park and Ride Stop',
        p: [
          `One listing places the restaurant a few minutes' walk from the Park and Ride stop. That makes Park and Ride buses useful for city centre visitors.`,
          `Follow the footpaths across the shopping parks using the map above. Watch for moving cars when crossing the busy retail car parks at Monks Cross.`,
        ],
      },
      {
        h: 'Bus Routes to Monks Cross and Vangarde',
        p: [
          `First York runs the Monks Cross Park and Ride service between the site and York. Other local routes also serve Monks Cross, though sources list different numbers.`,
          `Check the First Bus website for current routes before travelling to Vangarde. Timetables change on Sundays and bank holidays, so plan your journey ahead.`,
        ],
      },
      {
        h: 'Driving to Vangarde and the Park and Ride Site',
        p: [
          `Drivers heading for the restaurant should use the postcode YO32 9AE for the shopping park. The Park and Ride site uses a separate postcode, YO32 9JU, on Martello Way.`,
          `Weekend shopping traffic can slow roads around Monks Cross and the ring road. Allow extra time on Saturday afternoons and in the weeks before Christmas.`,
        ],
      },
      {
        h: 'Where to Park Near Nando\'s York Vangarde Monks Cross',
        p: [
          `One listing gives the shopping park car park a four hour maximum stay. That limit applies between 9am and 6pm, so check signs on arrival.`,
          `The Monks Cross Park and Ride site has around 800 spaces nearby. Parking there is free for bus users, while other drivers pay a £5 daily charge.`,
        ],
      },
      {
        h: 'Is the Vangarde Monks Cross Branch Halal? What to Check',
        p: [
          `The Vangarde restaurant does not appear on the halal list published on this site. Nando's publishes its own longer official list, which it updates over time.`,
          `Visit nandos.co.uk/halal to confirm the current status for the Monks Cross restaurant. You can also ring 01904 621563 and ask Vangarde staff before you visit.`,
        ],
      },
      {
        h: 'Vangarde Monks Cross Opening Times During the Week',
        p: [
          `Monday opens at 11:30am, while Tuesday starts later at noon, both closing at 10pm. Wednesday opens at 11:30am and closes at 10:30pm that evening.`,
          `Thursday and Friday run from 11am to 10:30pm, and Saturday from 11am to 10pm. Sunday runs from 11:30am until 4pm at Vangarde, as checked in November 2026.`,
        ],
      },
      {
        h: 'How to Contact the Vangarde Monks Cross Branch',
        p: [
          `Call 01904 621563 to reach the team at Vangarde Shopping Park in York. That number appears on the official Nando's page for the Monks Cross restaurant.`,
          `Ask Vangarde staff about allergens in person, since recipes and suppliers can change. Mention Vangarde when calling, so staff know which York branch you mean.`,
        ],
      },
      {
        h: "Other Nando's Restaurants Near Vangarde Monks Cross",
        p: [
          `[York City Centre](/locations/york/) is the closest alternative, about 2.1 miles away in a straight line. Leeds Thorpe Park sits about 19.8 miles away to the southwest.`,
          `Harrogate is about 20.0 miles from Monks Cross on Parliament Street. Castleford is about 22.3 miles away at Xscape on Colorado Way in West Yorkshire.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Is parking free at Vangarde Shopping Park?',
        a: `One listing says the shopping park car park has a four hour limit. That limit applies between 9am and 6pm, according to the same listing. The nearby Park and Ride site is free for bus users but charges others. Check signs on arrival, since parking rules at retail parks can change.`,
      },
      {
        q: 'Can I use Monks Cross Park and Ride to visit the restaurant?',
        a: `One listing places the restaurant a few minutes' walk from the Park and Ride stop. The Park and Ride site has around 800 spaces on Martello Way. Drivers who do not ride the bus pay a £5 daily parking charge. Check First Bus for the current Park and Ride timetable and fares.`,
      },
      {
        q: 'What time does the Vangarde branch close on Sunday?',
        a: `The Vangarde Monks Cross restaurant closes at 4pm on Sunday, according to official data. Sunday opening starts at 11:30am, giving a short lunchtime window for Sunday visits. The York City Centre branch also closes at 4pm on Sundays. Weekday evenings at Vangarde run until 10pm or 10:30pm, depending on the day.`,
      },
    ],
  },
};
