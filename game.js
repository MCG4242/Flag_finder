  /**
     * Complete, authoritative registry of all 193 United Nations Member States.
     * Fields:
     *  - iso2: ISO 3166-1 alpha-2 lowercase code (for crisp SVG/PNG flags via flagcdn.com)
     *  - iso3: ISO 3166-1 alpha-3 uppercase code (primary key to match GeoJSON features)
     *  - num:  ISO 3166-1 numeric code (used for Natural Earth TopoJSON matching)
     *  - name: Official short English UN member name
     *  - lat, lng: Representative coordinates (used for fly-to reveal and microstate pins)
     *  - micro: Boolean indicating tiny island nations / city-states that benefit from clickable pins
     */
    const UN_COUNTRIES = [
      { iso2: "af", iso3: "AFG", num: "004", name: "Afghanistan", lat: 33.93, lng: 67.71, micro: false },
      { iso2: "al", iso3: "ALB", num: "008", name: "Albania", lat: 41.15, lng: 20.17, micro: false },
      { iso2: "dz", iso3: "DZA", num: "012", name: "Algeria", lat: 28.03, lng: 1.66, micro: false },
      { iso2: "ad", iso3: "AND", num: "020", name: "Andorra", lat: 42.55, lng: 1.60, micro: true },
      { iso2: "ao", iso3: "AGO", num: "024", name: "Angola", lat: -11.20, lng: 17.87, micro: false },
      { iso2: "ag", iso3: "ATG", num: "028", name: "Antigua and Barbuda", lat: 17.06, lng: -61.80, micro: true },
      { iso2: "ar", iso3: "ARG", num: "032", name: "Argentina", lat: -38.42, lng: -63.62, micro: false },
      { iso2: "am", iso3: "ARM", num: "051", name: "Armenia", lat: 40.07, lng: 45.04, micro: false },
      { iso2: "au", iso3: "AUS", num: "036", name: "Australia", lat: -25.27, lng: 133.78, micro: false },
      { iso2: "at", iso3: "AUT", num: "040", name: "Austria", lat: 47.52, lng: 14.55, micro: false },
      { iso2: "az", iso3: "AZE", num: "031", name: "Azerbaijan", lat: 40.14, lng: 47.58, micro: false },
      { iso2: "bs", iso3: "BHS", num: "044", name: "Bahamas", lat: 25.03, lng: -77.40, micro: false },
      { iso2: "bh", iso3: "BHR", num: "048", name: "Bahrain", lat: 26.07, lng: 50.56, micro: true },
      { iso2: "bd", iso3: "BGD", num: "050", name: "Bangladesh", lat: 23.68, lng: 90.36, micro: false },
      { iso2: "bb", iso3: "BRB", num: "052", name: "Barbados", lat: 13.19, lng: -59.54, micro: true },
      { iso2: "by", iso3: "BLR", num: "112", name: "Belarus", lat: 53.71, lng: 27.95, micro: false },
      { iso2: "be", iso3: "BEL", num: "056", name: "Belgium", lat: 50.50, lng: 4.47, micro: false },
      { iso2: "bz", iso3: "BLZ", num: "084", name: "Belize", lat: 17.19, lng: -88.50, micro: false },
      { iso2: "bj", iso3: "BEN", num: "204", name: "Benin", lat: 9.31, lng: 2.32, micro: false },
      { iso2: "bt", iso3: "BTN", num: "064", name: "Bhutan", lat: 27.51, lng: 90.43, micro: false },
      { iso2: "bo", iso3: "BOL", num: "068", name: "Bolivia", lat: -16.29, lng: -63.59, micro: false },
      { iso2: "ba", iso3: "BIH", num: "070", name: "Bosnia and Herzegovina", lat: 43.92, lng: 17.68, micro: false },
      { iso2: "bw", iso3: "BWA", num: "072", name: "Botswana", lat: -22.33, lng: 24.68, micro: false },
      { iso2: "br", iso3: "BRA", num: "076", name: "Brazil", lat: -14.24, lng: -51.93, micro: false },
      { iso2: "bn", iso3: "BRN", num: "096", name: "Brunei", lat: 4.54, lng: 114.73, micro: false },
      { iso2: "bg", iso3: "BGR", num: "100", name: "Bulgaria", lat: 42.73, lng: 25.49, micro: false },
      { iso2: "bf", iso3: "BFA", num: "854", name: "Burkina Faso", lat: 12.24, lng: -1.56, micro: false },
      { iso2: "bi", iso3: "BDI", num: "108", name: "Burundi", lat: -3.37, lng: 29.92, micro: false },
      { iso2: "cv", iso3: "CPV", num: "132", name: "Cabo Verde", lat: 16.00, lng: -24.01, micro: true },
      { iso2: "kh", iso3: "KHM", num: "116", name: "Cambodia", lat: 12.57, lng: 104.99, micro: false },
      { iso2: "cm", iso3: "CMR", num: "120", name: "Cameroon", lat: 7.37, lng: 12.35, micro: false },
      { iso2: "ca", iso3: "CAN", num: "124", name: "Canada", lat: 56.13, lng: -106.35, micro: false },
      { iso2: "cf", iso3: "CAF", num: "140", name: "Central African Republic", lat: 6.61, lng: 20.94, micro: false },
      { iso2: "td", iso3: "TCD", num: "148", name: "Chad", lat: 15.45, lng: 18.73, micro: false },
      { iso2: "cl", iso3: "CHL", num: "152", name: "Chile", lat: -35.68, lng: -71.54, micro: false },
      { iso2: "cn", iso3: "CHN", num: "156", name: "China", lat: 35.86, lng: 104.20, micro: false },
      { iso2: "co", iso3: "COL", num: "170", name: "Colombia", lat: 4.57, lng: -74.30, micro: false },
      { iso2: "km", iso3: "COM", num: "174", name: "Comoros", lat: -11.88, lng: 43.87, micro: true },
      { iso2: "cg", iso3: "COG", num: "178", name: "Congo", lat: -0.23, lng: 15.83, micro: false },
      { iso2: "cr", iso3: "CRI", num: "188", name: "Costa Rica", lat: 9.75, lng: -83.75, micro: false },
      { iso2: "ci", iso3: "CIV", num: "384", name: "Ivory Coast", lat: 7.54, lng: -5.55, micro: false },
      { iso2: "hr", iso3: "HRV", num: "191", name: "Croatia", lat: 45.10, lng: 15.20, micro: false },
      { iso2: "cu", iso3: "CUB", num: "192", name: "Cuba", lat: 21.52, lng: -77.78, micro: false },
      { iso2: "cy", iso3: "CYP", num: "196", name: "Cyprus", lat: 35.13, lng: 33.43, micro: false },
      { iso2: "cz", iso3: "CZE", num: "203", name: "Czechia", lat: 49.82, lng: 15.47, micro: false },
      { iso2: "kp", iso3: "PRK", num: "408", name: "North Korea", lat: 40.34, lng: 127.51, micro: false },
      { iso2: "cd", iso3: "COD", num: "180", name: "Democratic Republic of the Congo", lat: -4.04, lng: 21.76, micro: false },
      { iso2: "dk", iso3: "DNK", num: "208", name: "Denmark", lat: 56.26, lng: 9.50, micro: false },
      { iso2: "dj", iso3: "DJI", num: "262", name: "Djibouti", lat: 11.83, lng: 42.59, micro: false },
      { iso2: "dm", iso3: "DMA", num: "212", name: "Dominica", lat: 15.41, lng: -61.37, micro: true },
      { iso2: "do", iso3: "DOM", num: "214", name: "Dominican Republic", lat: 18.74, lng: -70.16, micro: false },
      { iso2: "ec", iso3: "ECU", num: "218", name: "Ecuador", lat: -1.83, lng: -78.18, micro: false },
      { iso2: "eg", iso3: "EGY", num: "818", name: "Egypt", lat: 26.82, lng: 30.80, micro: false },
      { iso2: "sv", iso3: "SLV", num: "222", name: "El Salvador", lat: 13.79, lng: -88.90, micro: false },
      { iso2: "gq", iso3: "GNQ", num: "226", name: "Equatorial Guinea", lat: 1.65, lng: 10.27, micro: false },
      { iso2: "er", iso3: "ERI", num: "232", name: "Eritrea", lat: 15.18, lng: 39.78, micro: false },
      { iso2: "ee", iso3: "EST", num: "233", name: "Estonia", lat: 58.60, lng: 25.01, micro: false },
      { iso2: "sz", iso3: "SWZ", num: "748", name: "Eswatini", lat: -26.52, lng: 31.47, micro: false },
      { iso2: "et", iso3: "ETH", num: "231", name: "Ethiopia", lat: 9.15, lng: 40.49, micro: false },
      { iso2: "fj", iso3: "FJI", num: "242", name: "Fiji", lat: -17.71, lng: 178.07, micro: false },
      { iso2: "fi", iso3: "FIN", num: "246", name: "Finland", lat: 61.92, lng: 25.75, micro: false },
      { iso2: "fr", iso3: "FRA", num: "250", name: "France", lat: 46.23, lng: 2.21, micro: false },
      { iso2: "ga", iso3: "GAB", num: "266", name: "Gabon", lat: -0.80, lng: 11.61, micro: false },
      { iso2: "gm", iso3: "GMB", num: "270", name: "Gambia", lat: 13.44, lng: -15.31, micro: false },
      { iso2: "ge", iso3: "GEO", num: "268", name: "Georgia", lat: 42.32, lng: 43.36, micro: false },
      { iso2: "de", iso3: "DEU", num: "276", name: "Germany", lat: 51.17, lng: 10.45, micro: false },
      { iso2: "gh", iso3: "GHA", num: "288", name: "Ghana", lat: 7.95, lng: -1.02, micro: false },
      { iso2: "gr", iso3: "GRC", num: "300", name: "Greece", lat: 39.07, lng: 21.82, micro: false },
      { iso2: "gd", iso3: "GRD", num: "308", name: "Grenada", lat: 12.26, lng: -61.60, micro: true },
      { iso2: "gt", iso3: "GTM", num: "320", name: "Guatemala", lat: 15.78, lng: -90.23, micro: false },
      { iso2: "gn", iso3: "GIN", num: "324", name: "Guinea", lat: 9.95, lng: -9.70, micro: false },
      { iso2: "gw", iso3: "GNB", num: "624", name: "Guinea-Bissau", lat: 11.80, lng: -15.18, micro: false },
      { iso2: "gy", iso3: "GUY", num: "328", name: "Guyana", lat: 4.86, lng: -58.93, micro: false },
      { iso2: "ht", iso3: "HTI", num: "332", name: "Haiti", lat: 18.97, lng: -72.29, micro: false },
      { iso2: "hn", iso3: "HND", num: "340", name: "Honduras", lat: 15.20, lng: -86.24, micro: false },
      { iso2: "hu", iso3: "HUN", num: "348", name: "Hungary", lat: 47.16, lng: 19.50, micro: false },
      { iso2: "is", iso3: "ISL", num: "352", name: "Iceland", lat: 64.96, lng: -19.02, micro: false },
      { iso2: "in", iso3: "IND", num: "356", name: "India", lat: 20.59, lng: 78.96, micro: false },
      { iso2: "id", iso3: "IDN", num: "360", name: "Indonesia", lat: -0.79, lng: 113.92, micro: false },
      { iso2: "ir", iso3: "IRN", num: "364", name: "Iran", lat: 32.43, lng: 53.69, micro: false },
      { iso2: "iq", iso3: "IRQ", num: "368", name: "Iraq", lat: 33.22, lng: 43.68, micro: false },
      { iso2: "ie", iso3: "IRL", num: "372", name: "Ireland", lat: 53.41, lng: -8.24, micro: false },
      { iso2: "il", iso3: "ISR", num: "376", name: "Israel", lat: 31.05, lng: 34.85, micro: false },
      { iso2: "it", iso3: "ITA", num: "380", name: "Italy", lat: 41.87, lng: 12.57, micro: false },
      { iso2: "jm", iso3: "JAM", num: "388", name: "Jamaica", lat: 18.11, lng: -77.30, micro: false },
      { iso2: "jp", iso3: "JPN", num: "392", name: "Japan", lat: 36.20, lng: 138.25, micro: false },
      { iso2: "jo", iso3: "JOR", num: "400", name: "Jordan", lat: 30.59, lng: 36.24, micro: false },
      { iso2: "kz", iso3: "KAZ", num: "398", name: "Kazakhstan", lat: 48.02, lng: 66.92, micro: false },
      { iso2: "ke", iso3: "KEN", num: "404", name: "Kenya", lat: -0.02, lng: 37.91, micro: false },
      { iso2: "ki", iso3: "KIR", num: "296", name: "Kiribati", lat: 1.87, lng: -157.36, micro: true },
      { iso2: "kw", iso3: "KWT", num: "414", name: "Kuwait", lat: 29.31, lng: 47.48, micro: false },
      { iso2: "kg", iso3: "KGZ", num: "417", name: "Kyrgyzstan", lat: 41.20, lng: 74.77, micro: false },
      { iso2: "la", iso3: "LAO", num: "418", name: "Laos", lat: 19.86, lng: 102.50, micro: false },
      { iso2: "lv", iso3: "LVA", num: "428", name: "Latvia", lat: 56.88, lng: 24.60, micro: false },
      { iso2: "lb", iso3: "LBN", num: "422", name: "Lebanon", lat: 33.85, lng: 35.86, micro: false },
      { iso2: "ls", iso3: "LSO", num: "426", name: "Lesotho", lat: -29.61, lng: 28.23, micro: false },
      { iso2: "lr", iso3: "LBR", num: "430", name: "Liberia", lat: 6.43, lng: -9.43, micro: false },
      { iso2: "ly", iso3: "LBY", num: "434", name: "Libya", lat: 26.34, lng: 17.23, micro: false },
      { iso2: "li", iso3: "LIE", num: "438", name: "Liechtenstein", lat: 47.17, lng: 9.56, micro: true },
      { iso2: "lt", iso3: "LTU", num: "440", name: "Lithuania", lat: 55.17, lng: 23.88, micro: false },
      { iso2: "lu", iso3: "LUX", num: "442", name: "Luxembourg", lat: 49.82, lng: 6.13, micro: false },
      { iso2: "mg", iso3: "MDG", num: "450", name: "Madagascar", lat: -18.77, lng: 46.87, micro: false },
      { iso2: "mw", iso3: "MWI", num: "454", name: "Malawi", lat: -13.25, lng: 34.30, micro: false },
      { iso2: "my", iso3: "MYS", num: "458", name: "Malaysia", lat: 4.21, lng: 101.98, micro: false },
      { iso2: "mv", iso3: "MDV", num: "462", name: "Maldives", lat: 3.20, lng: 73.22, micro: true },
      { iso2: "ml", iso3: "MLI", num: "466", name: "Mali", lat: 17.57, lng: -4.00, micro: false },
      { iso2: "mt", iso3: "MLT", num: "470", name: "Malta", lat: 35.94, lng: 14.38, micro: true },
      { iso2: "mh", iso3: "MHL", num: "584", name: "Marshall Islands", lat: 7.13, lng: 171.18, micro: true },
      { iso2: "mr", iso3: "MRT", num: "478", name: "Mauritania", lat: 21.01, lng: -10.94, micro: false },
      { iso2: "mu", iso3: "MUS", num: "480", name: "Mauritius", lat: -20.35, lng: 57.55, micro: true },
      { iso2: "mx", iso3: "MEX", num: "484", name: "Mexico", lat: 23.63, lng: -102.55, micro: false },
      { iso2: "fm", iso3: "FSM", num: "583", name: "Micronesia", lat: 7.43, lng: 150.55, micro: true },
      { iso2: "mc", iso3: "MCO", num: "492", name: "Monaco", lat: 43.75, lng: 7.41, micro: true },
      { iso2: "mn", iso3: "MNG", num: "496", name: "Mongolia", lat: 46.86, lng: 103.85, micro: false },
      { iso2: "me", iso3: "MNE", num: "499", name: "Montenegro", lat: 42.71, lng: 19.37, micro: false },
      { iso2: "ma", iso3: "MAR", num: "504", name: "Morocco", lat: 31.79, lng: -7.09, micro: false },
      { iso2: "mz", iso3: "MOZ", num: "508", name: "Mozambique", lat: -18.67, lng: 35.53, micro: false },
      { iso2: "mm", iso3: "MMR", num: "104", name: "Myanmar", lat: 21.91, lng: 95.96, micro: false },
      { iso2: "na", iso3: "NAM", num: "516", name: "Namibia", lat: -22.96, lng: 18.49, micro: false },
      { iso2: "nr", iso3: "NRU", num: "520", name: "Nauru", lat: -0.52, lng: 166.93, micro: true },
      { iso2: "np", iso3: "NPL", num: "524", name: "Nepal", lat: 28.39, lng: 84.12, micro: false },
      { iso2: "nl", iso3: "NLD", num: "528", name: "Netherlands", lat: 52.13, lng: 5.29, micro: false },
      { iso2: "nz", iso3: "NZL", num: "554", name: "New Zealand", lat: -40.90, lng: 174.89, micro: false },
      { iso2: "ni", iso3: "NIC", num: "558", name: "Nicaragua", lat: 12.87, lng: -85.21, micro: false },
      { iso2: "ne", iso3: "NER", num: "562", name: "Niger", lat: 17.61, lng: 8.08, micro: false },
      { iso2: "ng", iso3: "NGA", num: "566", name: "Nigeria", lat: 9.08, lng: 8.68, micro: false },
      { iso2: "mk", iso3: "MKD", num: "807", name: "North Macedonia", lat: 41.61, lng: 21.75, micro: false },
      { iso2: "no", iso3: "NOR", num: "578", name: "Norway", lat: 60.47, lng: 8.47, micro: false },
      { iso2: "om", iso3: "OMN", num: "512", name: "Oman", lat: 21.51, lng: 55.92, micro: false },
      { iso2: "pk", iso3: "PAK", num: "586", name: "Pakistan", lat: 30.38, lng: 69.35, micro: false },
      { iso2: "pw", iso3: "PLW", num: "585", name: "Palau", lat: 7.51, lng: 134.58, micro: true },
      { iso2: "pa", iso3: "PAN", num: "591", name: "Panama", lat: 8.54, lng: -80.78, micro: false },
      { iso2: "pg", iso3: "PNG", num: "598", name: "Papua New Guinea", lat: -6.31, lng: 143.96, micro: false },
      { iso2: "py", iso3: "PRY", num: "600", name: "Paraguay", lat: -23.44, lng: -58.44, micro: false },
      { iso2: "pe", iso3: "PER", num: "604", name: "Peru", lat: -9.19, lng: -75.02, micro: false },
      { iso2: "ph", iso3: "PHL", num: "608", name: "Philippines", lat: 12.88, lng: 121.77, micro: false },
      { iso2: "pl", iso3: "POL", num: "616", name: "Poland", lat: 51.92, lng: 19.15, micro: false },
      { iso2: "pt", iso3: "PRT", num: "620", name: "Portugal", lat: 39.40, lng: -8.22, micro: false },
      { iso2: "qa", iso3: "QAT", num: "634", name: "Qatar", lat: 25.35, lng: 51.18, micro: false },
      { iso2: "kr", iso3: "KOR", num: "410", name: "South Korea", lat: 35.91, lng: 127.77, micro: false },
      { iso2: "md", iso3: "MDA", num: "498", name: "Moldova", lat: 47.41, lng: 28.37, micro: false },
      { iso2: "ro", iso3: "ROU", num: "642", name: "Romania", lat: 45.94, lng: 24.97, micro: false },
      { iso2: "ru", iso3: "RUS", num: "643", name: "Russia", lat: 61.52, lng: 105.32, micro: false },
      { iso2: "rw", iso3: "RWA", num: "646", name: "Rwanda", lat: -1.94, lng: 29.87, micro: false },
      { iso2: "kn", iso3: "KNA", num: "659", name: "Saint Kitts and Nevis", lat: 17.36, lng: -62.78, micro: true },
      { iso2: "lc", iso3: "LCA", num: "662", name: "Saint Lucia", lat: 13.91, lng: -60.98, micro: true },
      { iso2: "vc", iso3: "VCT", num: "670", name: "Saint Vincent and the Grenadines", lat: 12.98, lng: -61.29, micro: true },
      { iso2: "ws", iso3: "WSM", num: "882", name: "Samoa", lat: -13.76, lng: -172.10, micro: true },
      { iso2: "sm", iso3: "SMR", num: "674", name: "San Marino", lat: 43.94, lng: 12.46, micro: true },
      { iso2: "st", iso3: "STP", num: "678", name: "Sao Tome and Principe", lat: 0.19, lng: 6.61, micro: true },
      { iso2: "sa", iso3: "SAU", num: "682", name: "Saudi Arabia", lat: 23.89, lng: 45.08, micro: false },
      { iso2: "sn", iso3: "SEN", num: "686", name: "Senegal", lat: 14.50, lng: -14.45, micro: false },
      { iso2: "rs", iso3: "SRB", num: "688", name: "Serbia", lat: 44.02, lng: 21.01, micro: false },
      { iso2: "sc", iso3: "SYC", num: "690", name: "Seychelles", lat: -4.68, lng: 55.49, micro: true },
      { iso2: "sl", iso3: "SLE", num: "694", name: "Sierra Leone", lat: 8.46, lng: -11.78, micro: false },
      { iso2: "sg", iso3: "SGP", num: "702", name: "Singapore", lat: 1.35, lng: 103.82, micro: true },
      { iso2: "sk", iso3: "SVK", num: "703", name: "Slovakia", lat: 48.67, lng: 19.70, micro: false },
      { iso2: "si", iso3: "SVN", num: "705", name: "Slovenia", lat: 46.15, lng: 14.99, micro: false },
      { iso2: "sb", iso3: "SLB", num: "090", name: "Solomon Islands", lat: -9.65, lng: 160.16, micro: false },
      { iso2: "so", iso3: "SOM", num: "706", name: "Somalia", lat: 5.15, lng: 46.20, micro: false },
      { iso2: "za", iso3: "ZAF", num: "710", name: "South Africa", lat: -30.56, lng: 22.94, micro: false },
      { iso2: "ss", iso3: "SSD", num: "728", name: "South Sudan", lat: 6.88, lng: 31.31, micro: false },
      { iso2: "es", iso3: "ESP", num: "724", name: "Spain", lat: 40.46, lng: -3.75, micro: false },
      { iso2: "lk", iso3: "LKA", num: "144", name: "Sri Lanka", lat: 7.87, lng: 80.77, micro: false },
      { iso2: "sd", iso3: "SDN", num: "729", name: "Sudan", lat: 12.86, lng: 30.22, micro: false },
      { iso2: "sr", iso3: "SUR", num: "740", name: "Suriname", lat: 3.92, lng: -56.03, micro: false },
      { iso2: "se", iso3: "SWE", num: "752", name: "Sweden", lat: 60.13, lng: 18.64, micro: false },
      { iso2: "ch", iso3: "CHE", num: "756", name: "Switzerland", lat: 46.82, lng: 8.23, micro: false },
      { iso2: "sy", iso3: "SYR", num: "760", name: "Syrian Arab Republic", lat: 34.80, lng: 39.00, micro: false },
      { iso2: "tj", iso3: "TJK", num: "762", name: "Tajikistan", lat: 38.86, lng: 71.28, micro: false },
      { iso2: "th", iso3: "THA", num: "764", name: "Thailand", lat: 15.87, lng: 100.99, micro: false },
      { iso2: "tl", iso3: "TLS", num: "626", name: "Timor-Leste", lat: -8.87, lng: 125.73, micro: false },
      { iso2: "tg", iso3: "TGO", num: "768", name: "Togo", lat: 8.62, lng: 0.82, micro: false },
      { iso2: "to", iso3: "TON", num: "776", name: "Tonga", lat: -21.18, lng: -175.20, micro: true },
      { iso2: "tt", iso3: "TTO", num: "780", name: "Trinidad and Tobago", lat: 10.69, lng: -61.22, micro: true },
      { iso2: "tn", iso3: "TUN", num: "788", name: "Tunisia", lat: 33.89, lng: 9.54, micro: false },
      { iso2: "tr", iso3: "TUR", num: "792", name: "Türkiye", lat: 38.96, lng: 35.24, micro: false },
      { iso2: "tm", iso3: "TKM", num: "795", name: "Turkmenistan", lat: 38.97, lng: 59.56, micro: false },
      { iso2: "tv", iso3: "TUV", num: "798", name: "Tuvalu", lat: -7.11, lng: 177.65, micro: true },
      { iso2: "ug", iso3: "UGA", num: "800", name: "Uganda", lat: 1.37, lng: 32.29, micro: false },
      { iso2: "ua", iso3: "UKR", num: "804", name: "Ukraine", lat: 48.38, lng: 31.17, micro: false },
      { iso2: "ae", iso3: "ARE", num: "784", name: "United Arab Emirates", lat: 23.42, lng: 53.85, micro: false },
      { iso2: "gb", iso3: "GBR", num: "826", name: "United Kingdom", lat: 55.38, lng: -3.44, micro: false },
      { iso2: "tz", iso3: "TZA", num: "834", name: "United Republic of Tanzania", lat: -6.37, lng: 34.89, micro: false },
      { iso2: "us", iso3: "USA", num: "840", name: "United States of America", lat: 39.83, lng: -98.58, micro: false },
      { iso2: "uy", iso3: "URY", num: "858", name: "Uruguay", lat: -32.52, lng: -55.77, micro: false },
      { iso2: "uz", iso3: "UZB", num: "860", name: "Uzbekistan", lat: 41.38, lng: 64.59, micro: false },
      { iso2: "vu", iso3: "VUT", num: "548", name: "Vanuatu", lat: -15.38, lng: 166.96, micro: true },
      { iso2: "ve", iso3: "VEN", num: "862", name: "Venezuela", lat: 6.42, lng: -66.59, micro: false },
      { iso2: "vn", iso3: "VNM", num: "704", name: "Viet Nam", lat: 14.06, lng: 108.28, micro: false },
      { iso2: "ye", iso3: "YEM", num: "887", name: "Yemen", lat: 15.55, lng: 48.52, micro: false },
      { iso2: "zm", iso3: "ZMB", num: "894", name: "Zambia", lat: -13.13, lng: 27.85, micro: false },
      { iso2: "zw", iso3: "ZWE", num: "716", name: "Zimbabwe", lat: -19.02, lng: 29.15, micro: false }
    ];

    // Archipelagic / multi-island nations where inter-island water should also act as a hover/click hit zone
    const ARCHIPELAGO_ISO3 = new Set([
      "ATG", "BHS", "BHR", "BRB", "CPV", "COM", "CUB", "DMA", "FJI", "GRD",
      "IDN", "JPN", "KIR", "MDV", "MHL", "MUS", "FSM", "NRU", "NZL", "PLW",
      "PNG", "PHL", "KNA", "LCA", "VCT", "WSM", "STP", "SYC", "SGP", "SLB",
      "TON", "TTO", "TUV", "GBR", "VUT"
    ]);

  // Regional lookup by ISO3 code for progressive hints
  function getRegionHint(country) {
  const { iso3 } = country;

  if (["CAN", "MEX", "USA"].includes(iso3)) {
    return "North America";
  }

  if ([
    "ATG", "BHS", "BRB", "BLZ", "CRI", "CUB", "DMA", "DOM",
    "SLV", "GRD", "GTM", "HTI", "HND", "JAM", "NIC", "PAN",
    "KNA", "LCA", "VCT", "TTO"
  ].includes(iso3)) {
    return "Caribbean & Central America";
  }

  if ([
    "ARG", "BOL", "BRA", "CHL", "COL", "ECU", "GUY",
    "PRY", "PER", "SUR", "URY", "VEN"
  ].includes(iso3)) {
    return "South America";
  }

  if ([
    "ALB", "AND", "AUT", "BLR", "BEL", "BIH", "BGR", "HRV",
    "CYP", "CZE", "DNK", "EST", "FIN", "FRA", "DEU", "GRC",
    "HUN", "ISL", "IRL", "ITA", "LVA", "LIE", "LTU", "LUX",
    "MLT", "MCO", "MNE", "NLD", "MKD", "NOR", "POL", "PRT",
    "MDA", "ROU", "RUS", "SMR", "SRB", "SVK", "SVN", "ESP",
    "SWE", "CHE", "UKR", "GBR"
  ].includes(iso3)) {
    return "Europe";
  }

  if ([
    "DZA", "AGO", "BEN", "BWA", "BFA", "BDI", "CPV", "CMR",
    "CAF", "TCD", "COM", "COG", "CIV", "COD", "DJI", "EGY",
    "GNQ", "ERI", "SWZ", "ETH", "GAB", "GMB", "GHA", "GIN",
    "GNB", "KEN", "LSO", "LBR", "LBY", "MDG", "MWI", "MLI",
    "MRT", "MUS", "MAR", "MOZ", "NAM", "NER", "NGA", "RWA",
    "STP", "SEN", "SYC", "SLE", "SOM", "ZAF", "SSD", "SDN",
    "TGO", "TUN", "TZA", "UGA", "ZMB", "ZWE"
  ].includes(iso3)) {
    return "Africa";
  }

  if ([
    "ARM", "AZE", "BHR", "GEO", "IRN", "IRQ", "ISR", "JOR",
    "KWT", "LBN", "OMN", "QAT", "SAU", "SYR", "TUR", "ARE",
    "YEM"
  ].includes(iso3)) {
    return "Middle East & Caucasus";
  }

  if ([
    "AFG", "BGD", "BTN", "BRN", "KHM", "CHN", "PRK", "IND",
    "IDN", "JPN", "KAZ", "KGZ", "LAO", "MYS", "MDV", "MNG",
    "MMR", "NPL", "PAK", "PHL", "KOR", "SGP", "LKA", "TJK",
    "THA", "TLS", "TKM", "UZB", "VNM"
  ].includes(iso3)) {
    return "Asia";
  }

  if ([
    "AUS", "FJI", "KIR", "MHL", "FSM", "NRU", "NZL", "PLW",
    "PNG", "WSM", "SLB", "TON", "TUV", "VUT"
  ].includes(iso3)) {
    return "Oceania & Pacific";
  }

  return "Unassigned";
}

    // Fast lookup dictionaries
    const BY_ISO3 = new Map();
    const BY_NUM = new Map();
    const BY_NORMALIZED_NAME = new Map();

    function normalizeName(str) {
      return (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
    }

    UN_COUNTRIES.forEach(c => {
      BY_ISO3.set(c.iso3, c);
      BY_NUM.set(String(c.num).padStart(3, "0"), c);
      BY_NORMALIZED_NAME.set(normalizeName(c.name), c);
    });

    // Common GeoJSON naming variations mapped to ISO3
    const ALIAS_TO_ISO3 = {
      "unitedstates": "USA",
      "usa": "USA",
      "russia": "RUS",
      "southkorea": "KOR",
      "korea": "KOR",
      "northkorea": "PRK",
      "democraticrepublicofthecongo": "COD",
      "drcongo": "COD",
      "congodrc": "COD",
      "republicofthecongo": "COG",
      "congo": "COG",
      "tanzania": "TZA",
      "syria": "SYR",
      "vietnam": "VNM",
      "turkey": "TUR",
      "turkiye": "TUR",
      "czechrepublic": "CZE",
      "czechia": "CZE",
      "ivorycoast": "CIV",
      "cotedivoire": "CIV",
      "capeverde": "CPV",
      "caboverde": "CPV",
      "swaziland": "SWZ",
      "eswatini": "SWZ",
      "macedonia": "MKD",
      "northmacedonia": "MKD",
      "easttimor": "TLS",
      "timorleste": "TLS",
      "moldova": "MDA",
      "laopeoplesdemocraticrepublic": "LAO",
      "laos": "LAO",
      "bruneidarussalam": "BRN",
      "brunei": "BRN",
      "boliviaplurinationalstateof": "BOL",
      "venezuelabolivarianrepublicof": "VEN",
      "iranislamicrepublicof": "IRN",
      "micronesiafederatedstatesof": "FSM",
      "thebahamas": "BHS",
      "thegambia": "GMB",
      "guineabissau": "GNB",
      "saotomeandprincipe": "STP",
      "stvincentandthegrenadines": "VCT",
      "stkittsandnevis": "KNA",
      "stlucia": "LCA",
      "antiguaandbarbuda": "ATG",
      "bosniaandherz": "BIH",
      "centralafricanrep": "CAF",
      "dominicanrep": "DOM",
      "eqguinea": "GNQ",
      "solomonis": "SLB",
      "ssudan": "SSD"
    };

    /**
     * Resolves any GeoJSON/TopoJSON feature to one of our 193 UN Member States,
     * or returns null if the territory is not a UN member state (e.g., Antarctica, Greenland, Vatican City, Western Sahara).
     */
    function resolveUNCountry(feature) {
      const props = feature.properties || {};
      const rawName = normalizeName(props.NAME || props.ADMIN || props.NAME_LONG || props.name || "");

      // Explicitly exclude non-UN territories first (even if a dataset shares a numeric/ISO code like Morocco/Western Sahara)
      if (rawName && [
        "greenland", "puertorico", "newcaledonia", "frenchguiana", "falklandislands",
        "antarctica", "westernsahara", "wsahara", "somaliland", "kosovo", "taiwan", "palestine",
        "vatican", "holysee", "hongkong", "macao", "bermuda", "caymanislands",
        "guam", "americansamoa", "northernmarianaislands", "usvirginislands",
        "britishvirginislands", "aruba", "curacao", "sintmaarten", "faroeislands",
        "gibraltar", "isleofman", "jersey", "guernsey", "reunion", "martinique",
        "guadeloupe", "mayotte", "frenchpolynesia", "cookislands", "niue"
      ].includes(rawName)) {
        return null;
      }

      const candidatesIso3 = [
        feature.id,
        props.ISO_A3,
        props.ADM0_A3,
        props.iso_a3,
        props.id,
        props.SOV_A3
      ];

      for (const code of candidatesIso3) {
        if (typeof code === "string" && code.length === 3 && code !== "-99") {
          const upper = code.toUpperCase();
          if (BY_ISO3.has(upper)) {
            return BY_ISO3.get(upper);
          }
        }
      }

      // Numeric ISO match (Natural Earth world-atlas TopoJSON uses numeric feature.id)
      if (feature.id !== undefined && feature.id !== null) {
        const numKey = String(feature.id).padStart(3, "0");
        if (BY_NUM.has(numKey)) {
          return BY_NUM.get(numKey);
        }
      }

      // Name / Alias fallback
      const possibleNames = [props.NAME_LONG, props.ADMIN, props.NAME, props.name, props.SOVEREIGNT];
      for (const n of possibleNames) {
        const norm = normalizeName(n);
        if (!norm) continue;
        if (BY_NORMALIZED_NAME.has(norm)) return BY_NORMALIZED_NAME.get(norm);
        if (ALIAS_TO_ISO3[norm] && BY_ISO3.has(ALIAS_TO_ISO3[norm])) {
          return BY_ISO3.get(ALIAS_TO_ISO3[norm]);
        }
      }

      return null;
    }

    // =========================================================================
    // MAP API CONFIGURATION & POLYGON / MARKER STYLING
    // =========================================================================
    const MAP_API_KEY = "cb1_5loi_1_cd0921573d1f48dee29547ff";

    let map;
    let geoJsonLayer;
    let hitZoneLayerGroup;
    let microstateLayerGroup;
    const layersByIso3 = new Map();
    const hitLayersByIso3 = new Map();
    const microMarkersByIso3 = new Map();
    let hoveredIso3 = null;
    let scrollToastTimeout = null;
    let feedbackTimeout = null;

    const state = {
      queue: [],
      currentIndex: 0,
      target: null,
      attemptsLeft: 3,
      hintsUsed: 0,
      roundLocked: false,
      score: 0,
      streak: 0,
      bestStreak: 0,
      firstTryCorrect: 0,
      solvedStatusByIso3: new Map(), // Maps iso3 -> 'solved' | 'solvedHint' | 'solved1Miss' | 'solved2Miss'
      missedIso3: new Set(),
      missedCountries: [],
      showMicrostatePins: true
    };

    const STYLES = {
      default: {
        fillColor: "#4ade80",
        fillOpacity: 0.92,
        color: "#14532d",
        weight: 1.15,
        opacity: 0.9
      },
      hover: {
        fillColor: "#fef08a",
        fillOpacity: 0.96,
        color: "#ffffff",
        weight: 2.2,
        opacity: 1
      },
      solved: {
        fillColor: "#15803d",
        fillOpacity: 0.95,
        color: "#052e16",
        weight: 1.25,
        opacity: 0.95
      },
      solvedHint: {
        fillColor: "#fde047",
        fillOpacity: 0.95,
        color: "#854d0e",
        weight: 1.25,
        opacity: 0.95
      },
      solved1Miss: {
        fillColor: "#fdba74",
        fillOpacity: 0.95,
        color: "#9a3412",
        weight: 1.25,
        opacity: 0.95
      },
      solved2Miss: {
        fillColor: "#fb923c",
        fillOpacity: 0.95,
        color: "#9a3412",
        weight: 1.25,
        opacity: 0.95
      },
      missed: {
        fillColor: "#dc2626",
        fillOpacity: 0.92,
        color: "#7f1d1d",
        weight: 1.35,
        opacity: 0.95
      },
      wrong: {
        fillColor: "#ef4444",
        fillOpacity: 0.9,
        color: "#7f1d1d",
        weight: 2,
        opacity: 1
      },
      reveal: {
        fillColor: "#f59e0b",
        fillOpacity: 0.95,
        color: "#ffffff",
        weight: 2.5,
        opacity: 1
      },
      nonUN: {
        fillColor: "#86efac",
        fillOpacity: 0.72,
        color: "#14532d",
        weight: 1.15,
        opacity: 0.9
      }
    };

    // Helper to check if a country has already been completed (solved or missed)
    function isCountryCompleted(iso3) {
      return state.solvedStatusByIso3.has(iso3) || state.missedIso3.has(iso3);
    }

    // =========================================================================
    // INITIALIZE LEAFLET MAP
    // =========================================================================
    function initMap() {
      map = L.map("map", {
        center: [20, 10],
        zoom: 2.3,
        minZoom: 2,
        maxZoom: 10,
        zoomControl: false, // We provide custom bottom-left + / - and fullscreen controls
        scrollWheelZoom: false, // Handled manually to require Ctrl + Scroll
        worldCopyJump: true,
        maxBounds: [[-85, -260], [85, 260]],
        maxBoundsViscosity: 0.85
      });

      // Custom panes so coastal/inter-island water hit-buffers sit beneath visible landmass polygons
      map.createPane("waterHitPane");
      map.getPane("waterHitPane").style.zIndex = 390;

      // Map tile layer configured with user API key (no-labels cartography) + automatic fallback
      const primaryTileUrl = `https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png?apikey=${encodeURIComponent(MAP_API_KEY)}`;
      const fallbackTileUrl = "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";

      const tileLayer = L.tileLayer(primaryTileUrl, {
        subdomains: "abcd",
        maxZoom: 19,
        opacity: 0.22,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a> &bull; Natural Earth'
      });

      let switchedToFallback = false;
      tileLayer.on("tileerror", () => {
        if (!switchedToFallback) {
          switchedToFallback = true;
          tileLayer.setUrl(fallbackTileUrl);
        }
      });

      tileLayer.addTo(map);

      // Ctrl + Scroll (or Cmd + Scroll on macOS) Zoom Handler
      const mapEl = document.getElementById("map");
      mapEl.addEventListener("wheel", (e) => {
        e.preventDefault();
        if (e.ctrlKey || e.metaKey) {
          const delta = e.deltaY < 0 ? 1 : -1;
          const targetZoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), map.getZoom() + delta));
          const containerPoint = map.mouseEventToContainerPoint(e);
          const latLng = map.containerPointToLatLng(containerPoint);
          map.setZoomAround(latLng, targetZoom);
        } else {
          showScrollHint();
        }
      }, { passive: false });

      hitZoneLayerGroup = L.layerGroup().addTo(map);
      microstateLayerGroup = L.layerGroup().addTo(map);
    }

    function showScrollHint() {
      const toast = document.getElementById("scroll-toast");
      toast.classList.remove("opacity-0");
      toast.classList.add("opacity-100");
      clearTimeout(scrollToastTimeout);
      scrollToastTimeout = setTimeout(() => {
        toast.classList.remove("opacity-100");
        toast.classList.add("opacity-0");
      }, 1500);
    }

    // =========================================================================
    // LOAD OPEN-SOURCE COUNTRY BOUNDARIES (193 UN MEMBER STATES)
    // =========================================================================
    async function loadWorldBoundaries() {
      const subtext = document.getElementById("loading-subtext");

      const sources = [
        {
          label: "Natural Earth 50m Admin-0 Countries GeoJSON",
          url: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson",
          type: "geojson"
        },
        {
          label: "Natural Earth 110m Admin-0 Countries GeoJSON",
          url: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson",
          type: "geojson"
        },
        {
          label: "Natural Earth 50m Vector Atlas",
          url: "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json",
          type: "topojson"
        },
        {
          label: "Natural Earth 110m Vector Atlas",
          url: "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
          type: "topojson"
        }
      ];

      let geojson = null;

      for (const src of sources) {
        try {
          subtext.textContent = `Fetching ${src.label}...`;
          const response = await fetch(src.url);
          if (!response.ok) continue;
          const data = await response.json();

          if (src.type === "topojson" && window.topojson && data.objects && data.objects.countries) {
            geojson = topojson.feature(data, data.objects.countries);
          } else if (data.type === "FeatureCollection") {
            geojson = data;
          }

          if (geojson && geojson.features && geojson.features.length > 0) {
            break;
          }
        } catch (err) {
          console.warn(`Failed to load ${src.label}:`, err);
        }
      }

      if (!geojson) {
        subtext.textContent = "Network error loading map boundaries. Please check your connection and reload.";
        return;
      }

      buildMapLayers(geojson);
      document.getElementById("loading-overlay").classList.add("hidden");
      startNewGame();
    }

    /**
     * Fixes antimeridian (±180° longitude) polygon wrapping artifacts (such as eastern Russia
     * and Fiji) where a single polygon ring jumps between +179° and -179°, causing Leaflet
     * to draw a horizontal green bar all the way across the world map.
     */
    function sanitizeAntimeridianGeoJSON(geojson) {
      if (!geojson || !Array.isArray(geojson.features)) return geojson;

      function fixRing(ring) {
        if (!Array.isArray(ring) || ring.length === 0) return ring;
        const fixed = [[ring[0][0], ring[0][1]]];
        for (let i = 1; i < ring.length; i++) {
          let lng = ring[i][0];
          const lat = ring[i][1];
          const prevLng = fixed[i - 1][0];
          while (lng - prevLng > 180) lng -= 360;
          while (lng - prevLng < -180) lng += 360;
          fixed.push([lng, lat]);
        }
        return fixed;
      }

      const sanitizedFeatures = geojson.features.map((feature) => {
        if (!feature || !feature.geometry) return feature;
        const geom = feature.geometry;

        if (geom.type === "Polygon") {
          return {
            ...feature,
            geometry: {
              ...geom,
              coordinates: geom.coordinates.map(fixRing)
            }
          };
        }

        if (geom.type === "MultiPolygon") {
          return {
            ...feature,
            geometry: {
              ...geom,
              coordinates: geom.coordinates.map((poly) => poly.map(fixRing))
            }
          };
        }

        return feature;
      });

      return {
        ...geojson,
        features: sanitizedFeatures
      };
    }

    /**
     * Computes a 2D convex hull (Monotone Chain) over [lng, lat] points so the water
     * enclosed between islands of an archipelago becomes part of that nation's hover/click zone.
     */
    function computeConvexHull(points) {
      if (points.length < 3) return points;
      const sorted = [...points].sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
      const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

      const lower = [];
      for (const p of sorted) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
          lower.pop();
        }
        lower.push(p);
      }

      const upper = [];
      for (let i = sorted.length - 1; i >= 0; i--) {
        const p = sorted[i];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
          upper.pop();
        }
        upper.push(p);
      }

      upper.pop();
      lower.pop();
      return lower.concat(upper);
    }

    /**
     * Clusters island polygons by proximity (~18 deg) so multi-hemisphere nations
     * (like USA: Alaska/Hawaii/Mainland, or France/UK) bridge nearby island groups
     * without stretching across entire oceans.
     */
    function buildArchipelagoHitPolygons(features, maxSpanDeg = 18) {
      const polygons = [];
      features.forEach((f) => {
        const geom = f.geometry;
        if (!geom) return;
        const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
        polys.forEach((poly) => {
          const outer = poly[0];
          if (!outer || outer.length < 3) return;
          let sumLng = 0, sumLat = 0;
          outer.forEach(([lng, lat]) => {
            sumLng += lng;
            sumLat += lat;
          });
          polygons.push({
            ring: outer,
            centroid: [sumLng / outer.length, sumLat / outer.length]
          });
        });
      });

      if (polygons.length <= 1) return [];

      // Greedy spatial clustering
      const clusters = [];
      polygons.forEach((poly) => {
        let placed = false;
        for (const cluster of clusters) {
          const dx = Math.abs(poly.centroid[0] - cluster.center[0]);
          const dy = Math.abs(poly.centroid[1] - cluster.center[1]);
          if (dx <= maxSpanDeg && dy <= maxSpanDeg) {
            cluster.items.push(poly);
            const n = cluster.items.length;
            cluster.center = [
              (cluster.center[0] * (n - 1) + poly.centroid[0]) / n,
              (cluster.center[1] * (n - 1) + poly.centroid[1]) / n
            ];
            placed = true;
            break;
          }
        }
        if (!placed) {
          clusters.push({ center: [...poly.centroid], items: [poly] });
        }
      });

      const hullPolys = [];
      clusters.forEach((cluster) => {
        if (cluster.items.length < 2) return;
        const pts = [];
        cluster.items.forEach((item) => {
          const step = Math.max(1, Math.floor(item.ring.length / 40));
          for (let i = 0; i < item.ring.length; i += step) {
            pts.push(item.ring[i]);
          }
        });
        const hull = computeConvexHull(pts);
        if (hull.length >= 3) {
          hull.push(hull[0]);
          hullPolys.push([hull]);
        }
      });

      return hullPolys;
    }

    function bindInteractiveCountryEvents(layer, unCountry, isMicroMarker = false) {
      layer.on("mouseover", () => {
        if (isCountryCompleted(unCountry.iso3)) return;
        hoveredIso3 = unCountry.iso3;
        applyCountryStyle(unCountry.iso3, STYLES.hover, true);
      });

      layer.on("mouseout", () => {
        if (hoveredIso3 === unCountry.iso3) {
          hoveredIso3 = null;
        }
        restoreCountryStyle(unCountry.iso3);
      });

      layer.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        if (isCountryCompleted(unCountry.iso3)) return;
        handleCountryGuess(unCountry);
      });
    }

    function buildMapLayers(geojson) {
      const cleanGeoJson = sanitizeAntimeridianGeoJSON(geojson);
      const featuresByIso3 = new Map();

      // 1. Build coastal & archipelagic water hit-zones underneath the landmasses
      cleanGeoJson.features.forEach((feature) => {
        const unCountry = resolveUNCountry(feature);
        if (!unCountry) return;
        if (!featuresByIso3.has(unCountry.iso3)) {
          featuresByIso3.set(unCountry.iso3, []);
        }
        featuresByIso3.get(unCountry.iso3).push(feature);
      });

      featuresByIso3.forEach((countryFeatures, iso3) => {
        const unCountry = BY_ISO3.get(iso3);
        const isArchipelago = ARCHIPELAGO_ISO3.has(iso3);
        const hitLayers = [];

        // Thin coastal water margin around every country (narrow exterior stroke buffer)
        const coastalBuffer = L.geoJSON(
          { type: "FeatureCollection", features: countryFeatures },
          {
            pane: "waterHitPane",
            style: {
              fillColor: "#000000",
              fillOpacity: 0.001,
              color: "#000000",
              opacity: 0.001,
              weight: isArchipelago ? 14 : 7,
              lineJoin: "round",
              lineCap: "round"
            }
          }
        );
        coastalBuffer.eachLayer((l) => bindInteractiveCountryEvents(l, unCountry));
        hitZoneLayerGroup.addLayer(coastalBuffer);
        hitLayers.push(coastalBuffer);

        // For island nations (Bahamas, Indonesia, Philippines, etc.), bridge the inter-island water
        if (isArchipelago) {
          const hullPolys = buildArchipelagoHitPolygons(countryFeatures, iso3 === "IDN" ? 28 : 16);
          if (hullPolys.length > 0) {
            const interIslandZone = L.geoJSON(
              {
                type: "Feature",
                geometry: { type: "MultiPolygon", coordinates: hullPolys }
              },
              {
                pane: "waterHitPane",
                style: {
                  fillColor: "#38bdf8",
                  fillOpacity: 0.001,
                  color: "#38bdf8",
                  opacity: 0.001,
                  weight: 8,
                  lineJoin: "round"
                }
              }
            );
            interIslandZone.eachLayer((l) => bindInteractiveCountryEvents(l, unCountry));
            hitZoneLayerGroup.addLayer(interIslandZone);
            hitLayers.push(interIslandZone);
          }
        }

        hitLayersByIso3.set(iso3, hitLayers);
      });

      // 2. Render crisp visible country landmass polygons on top
      geoJsonLayer = L.geoJSON(cleanGeoJson, {
        style: (feature) => {
          const unCountry = resolveUNCountry(feature);
          return unCountry ? STYLES.default : STYLES.nonUN;
        },
        onEachFeature: (feature, layer) => {
          const unCountry = resolveUNCountry(feature);
          if (!unCountry) {
            // Non-UN territories keep visible borders but cannot be hovered/selected
            layer.options.interactive = false;
            return;
          }

          if (!layersByIso3.has(unCountry.iso3)) {
            layersByIso3.set(unCountry.iso3, []);
          }
          layersByIso3.get(unCountry.iso3).push(layer);

          bindInteractiveCountryEvents(layer, unCountry);
        }
      }).addTo(map);

      // 3. Add clickable pins for microstates & small island nations (e.g., Monaco, Nauru, Tuvalu, Andorra)
      UN_COUNTRIES.forEach((country) => {
        const hasPolygon = layersByIso3.has(country.iso3);
        if (country.micro || !hasPolygon) {
          const marker = L.circleMarker([country.lat, country.lng], {
            radius: hasPolygon ? 5.5 : 6.5,
            fillColor: "#4ade80",
            fillOpacity: 0.95,
            color: "#14532d",
            weight: 1.8,
            className: "microstate-marker"
          });

          bindInteractiveCountryEvents(marker, country, true);

          microMarkersByIso3.set(country.iso3, marker);
          microstateLayerGroup.addLayer(marker);
        }
      });
    }

    function applyCountryStyle(iso3, styleObj, bringToFront = false) {
      const layers = layersByIso3.get(iso3);
      if (layers) {
        layers.forEach((layer) => {
          layer.setStyle(styleObj);
          if (bringToFront && !L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
            layer.bringToFront();
          }
        });
      }

      const marker = microMarkersByIso3.get(iso3);
      if (marker) {
        const hasPolygon = layersByIso3.has(iso3);
        const isHover = styleObj === STYLES.hover;
        marker.setStyle({
          radius: isHover ? 8 : (hasPolygon ? 5.5 : 6.5),
          fillColor: styleObj.fillColor,
          color: styleObj.color,
          weight: styleObj.weight || 1.8
        });
      }
    }

    function restoreCountryStyle(iso3) {
      let baseStyle = STYLES.default;
      if (state.solvedStatusByIso3.has(iso3)) {
        const statusKey = state.solvedStatusByIso3.get(iso3);
        baseStyle = STYLES[statusKey] || STYLES.solved;
      } else if (state.missedIso3.has(iso3)) {
        baseStyle = STYLES.missed;
      }
      applyCountryStyle(iso3, baseStyle, false);
    }

    function setCountryInteractivity(iso3, enabled) {
      const layers = layersByIso3.get(iso3);
      if (layers) {
        layers.forEach((layer) => {
          layer.options.interactive = enabled;
          if (layer._path) {
            layer._path.style.pointerEvents = enabled ? "auto" : "none";
            layer._path.style.cursor = enabled ? "pointer" : "default";
          }
        });
      }

      const hitLayers = hitLayersByIso3.get(iso3);
      if (hitLayers) {
        hitLayers.forEach((group) => {
          group.eachLayer((l) => {
            l.options.interactive = enabled;
            if (l._path) {
              l._path.style.pointerEvents = enabled ? "auto" : "none";
              l._path.style.cursor = enabled ? "pointer" : "default";
            }
          });
        });
      }

      const marker = microMarkersByIso3.get(iso3);
      if (marker) {
        marker.options.interactive = enabled;
        if (marker._path) {
          marker._path.style.pointerEvents = enabled ? "auto" : "none";
          marker._path.style.cursor = enabled ? "pointer" : "default";
        }
      }
    }

    function getPoolForMode(modeValue, countries = UN_COUNTRIES) {
      if (modeValue && modeValue.startsWith("region:")) {
      const targetRegion = modeValue.slice("region:".length);
      return countries.filter((country) => getRegionHint(country) === targetRegion);
      }

     return [...countries];
    }
    
    function buildRoundQueue(modeValue, countries = UN_COUNTRIES) {
      const pool = getPoolForMode(modeValue, countries);
      const shuffled = shuffleArray(pool); 
      
      // your existing shuffle helper
      if (modeValue === "20" || modeValue === "50") {
      const limit = Number(modeValue);
      return shuffled.slice(0, Math.min(limit, shuffled.length));
      }

      // "all" or any "region:*" mode plays through the full matching pool
    return shuffled;
   }



    // =========================================================================
    // GAME LOGIC & ROUND FLOW
    // =========================================================================
    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

  function startNewGame() {
    const modeValue = document.getElementById("mode-select").value;
    const isRegionMode = modeValue.startsWith("region:");
    const targetRegion = isRegionMode ? modeValue.slice("region:".length) : null;

    const pool = isRegionMode
      ? UN_COUNTRIES.filter((country) => getRegionHint(country) === targetRegion)
      : UN_COUNTRIES;

    const shuffled = shuffleArray(pool);
    const parsedCount = parseInt(modeValue, 10);

      state.queue = !isRegionMode && Number.isFinite(parsedCount)
      ? shuffled.slice(0, parsedCount)
      : shuffled;

      state.currentIndex = 0;
      state.score = 0;
      state.streak = 0;
      state.bestStreak = 0;
      state.firstTryCorrect = 0;
      state.solvedStatusByIso3.clear();
      state.missedIso3.clear();
      state.missedCountries = [];
      state.roundLocked = false;

      // Reset all polygon, water hit-zone, and marker states
      UN_COUNTRIES.forEach((c) => {
        setCountryInteractivity(c.iso3, true);
        restoreCountryStyle(c.iso3);
      });

      document.getElementById("summary-modal").classList.add("hidden");
      document.getElementById("feedback-toast").classList.add("hidden");

      map.setView([20, 10], 2.3);
      loadCurrentQuestion();
  }

    function loadCurrentQuestion() {
      if (state.currentIndex >= state.queue.length) {
        endGame();
        return;
      }

      state.target = state.queue[state.currentIndex];
      state.attemptsLeft = 3;
      state.hintsUsed = 0;
      state.roundLocked = false;

      // Update Top Banner Flag (crisp w320 asset with full unaltered aspect ratio)
      const flagImg = document.getElementById("target-flag-img");
      const flagFallback = document.getElementById("target-flag-fallback");
      flagImg.classList.remove("hidden");
      flagFallback.classList.add("hidden");
      flagImg.src = `https://flagcdn.com/w320/${state.target.iso2}.png`;
      flagImg.onerror = () => {
        flagImg.classList.add("hidden");
        flagFallback.classList.remove("hidden");
      };

      // Reset Prompt & Hint UI
      document.getElementById("prompt-label").textContent = "Locate this country";
      const hintDisplay = document.getElementById("hint-display");
      hintDisplay.classList.add("hidden");
      hintDisplay.innerHTML = `Starts with: <span id="hint-letter" class="underline font-extrabold">?</span>`;

      const hintBtn = document.getElementById("hint-btn");
      hintBtn.disabled = false;
      hintBtn.classList.remove("opacity-50", "cursor-not-allowed");
      document.getElementById("hint-btn-label").textContent = "Hint 1 (-15 pts)";

      updateAttemptsUI();
      updateStatsUI();
    }

function useHint() {
  if (state.roundLocked || state.hintsUsed >= 2 || !state.target) return;

  state.hintsUsed += 1;

  const hintDisplay = document.getElementById("hint-display");
  const hintBtn = document.getElementById("hint-btn");
  const hintBtnLabel = document.getElementById("hint-btn-label");
  const name = state.target.name.trim();
  const firstChar = name.charAt(0).toUpperCase();
  const secondChar = name.length > 1 ? name.charAt(1) : "";
  const region = getRegionHint(state.target);
  const penaltyTotal = state.hintsUsed * 15;

  hintDisplay.classList.remove("hidden");

  if (state.hintsUsed === 1) {
    hintDisplay.innerHTML = `Region: <span class="font-extrabold">${region}</span> <span class="text-amber-200/80 font-normal">(-${penaltyTotal} pts)</span>`;
    hintBtnLabel.textContent = "Hint 2 (-15 pts)";
  } else if (state.hintsUsed === 2) {
    hintDisplay.innerHTML = `Region: <span class="font-extrabold">${region}</span> &bull; <span class="underline font-extrabold">${firstChar}${secondChar}…</span> (-${penaltyTotal} pts)</span>`;
    hintBtn.disabled = true;
    hintBtn.classList.add("opacity-50", "cursor-not-allowed");
    hintBtnLabel.textContent = "All Hints Used";
  }
}

    function handleCountryGuess(clickedCountry) {
      if (state.roundLocked || !state.target) return;
      if (isCountryCompleted(clickedCountry.iso3)) return;

      // Correct Guess!
      if (clickedCountry.iso3 === state.target.iso3) {
        state.roundLocked = true;
        setCountryInteractivity(state.target.iso3, false);

        const missesCount = 3 - state.attemptsLeft;
        const basePoints = missesCount === 0 ? 100 : missesCount === 1 ? 70 : 40;
        const hintDeduction = state.hintsUsed * 15;
        const streakBonus = missesCount === 0 ? Math.min(state.streak * 10, 50) : 0;
        const earned = Math.max(10, basePoints - hintDeduction + streakBonus);

        // Determine map color state: misses take precedence (orange / reddish-orange),
        // otherwise yellow if hints were used, otherwise emerald green
        let solvedStyleKey = "solved";
        if (missesCount === 2) {
          solvedStyleKey = "solved2Miss";
        } else if (missesCount === 1) {
          solvedStyleKey = "solved1Miss";
        } else if (state.hintsUsed > 0) {
          solvedStyleKey = "solvedHint";
        }

        state.solvedStatusByIso3.set(state.target.iso3, solvedStyleKey);

        state.score += earned;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        if (missesCount === 0 && state.hintsUsed === 0) {
          state.firstTryCorrect += 1;
        }

        applyCountryStyle(state.target.iso3, STYLES[solvedStyleKey], true);
        showFeedback(`Correct! ${state.target.name} (+${earned} pts)`, "success");
        updateStatsUI();

        setTimeout(() => {
          state.currentIndex += 1;
          loadCurrentQuestion();
        }, 1150);
        return;
      }

      // Incorrect Guess
      state.attemptsLeft -= 1;
      state.streak = 0;
      updateAttemptsUI();
      updateStatsUI();

      // Briefly flash clicked country red
      applyCountryStyle(clickedCountry.iso3, STYLES.wrong, true);
      setTimeout(() => {
        if (hoveredIso3 === clickedCountry.iso3 && !isCountryCompleted(clickedCountry.iso3)) {
          applyCountryStyle(clickedCountry.iso3, STYLES.hover, true);
        } else {
          restoreCountryStyle(clickedCountry.iso3);
        }
      }, 650);

      if (state.attemptsLeft > 0) {
        showFeedback(`That's ${clickedCountry.name} — try again! (${state.attemptsLeft} left)`, "error");
      } else {
        revealAndAdvance(`Out of attempts! That was ${state.target.name}.`);
      }
    }

    function skipQuestion() {
      if (state.roundLocked || !state.target) return;
      state.attemptsLeft = 0;
      state.streak = 0;
      updateAttemptsUI();
      updateStatsUI();
      revealAndAdvance(`Skipped — it was ${state.target.name}.`);
    }

    function revealAndAdvance(message) {
      state.roundLocked = true;
      state.missedIso3.add(state.target.iso3);
      state.missedCountries.push(state.target);
      setCountryInteractivity(state.target.iso3, false);

      // Flash reveal highlight, then lock permanently to red ("missed")
      applyCountryStyle(state.target.iso3, STYLES.reveal, true);
      map.flyTo([state.target.lat, state.target.lng], Math.max(map.getZoom(), 4), {
        duration: 0.9
      });

      showFeedback(message, "warning");

      setTimeout(() => {
        applyCountryStyle(state.target.iso3, STYLES.missed, false);
        state.currentIndex += 1;
        loadCurrentQuestion();
      }, 1700);
    }

    function endGame() {
      const total = state.queue.length;
      const solvedCount = total - state.missedCountries.length;
      const accuracy = Math.round((solvedCount / total) * 100);

      document.getElementById("summary-subtitle").textContent =
        `You found ${solvedCount} of ${total} UN member states.`;
      document.getElementById("summary-score").textContent = state.score.toLocaleString();
      document.getElementById("summary-accuracy").textContent = `${accuracy}%`;
      document.getElementById("summary-streak").textContent = state.bestStreak;

      const missedContainer = document.getElementById("missed-container");
      const missedList = document.getElementById("missed-list");
      missedList.innerHTML = "";

      if (state.missedCountries.length > 0) {
        missedContainer.classList.remove("hidden");
        state.missedCountries.forEach((c) => {
          const badge = document.createElement("span");
          badge.className = "inline-flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-2 py-1 rounded-lg text-xs text-slate-200";
          badge.innerHTML = `<img src="https://flagcdn.com/w40/${c.iso2}.png" alt="" class="w-4 h-3 object-cover rounded-sm" /><span>${c.name}</span>`;
          missedList.appendChild(badge);
        });
      } else {
        missedContainer.classList.add("hidden");
      }

      document.getElementById("summary-modal").classList.remove("hidden");
    }

    // =========================================================================
    // UI HELPERS
    // =========================================================================
    function updateAttemptsUI() {
      const container = document.getElementById("attempts-dots");
      container.innerHTML = "";
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        const active = i < state.attemptsLeft;
        dot.className = `w-2.5 h-2.5 rounded-full transition-colors ${active ? "bg-emerald-400" : "bg-rose-500/50"}`;
        container.appendChild(dot);
      }
    }

    function updateStatsUI() {
      const total = state.queue.length || 193;
      const currentNum = Math.min(state.currentIndex + 1, total);
      document.getElementById("stat-progress").textContent = `${currentNum} / ${total}`;
      document.getElementById("stat-score").textContent = state.score.toLocaleString();
      document.getElementById("stat-streak").textContent = `${state.streak} 🔥`;

      document.getElementById("stat-progress-mobile").textContent = `${currentNum}/${total}`;
      document.getElementById("stat-score-mobile").textContent = state.score.toLocaleString();
      document.getElementById("stat-streak-mobile").textContent = `${state.streak}🔥`;
    }

    function showFeedback(text, type) {
      const toast = document.getElementById("feedback-toast");
      const pill = document.getElementById("feedback-pill");
      const icon = document.getElementById("feedback-icon");
      const label = document.getElementById("feedback-text");

      pill.className = "animate-pop-in flex items-center gap-2.5 px-4 py-2.5 rounded-2xl shadow-xl border backdrop-blur-md text-sm font-bold ";
      if (type === "success") {
        pill.className += "bg-emerald-950/90 border-emerald-500/60 text-emerald-200";
        icon.textContent = "✅";
      } else if (type === "error") {
        pill.className += "bg-rose-950/90 border-rose-500/60 text-rose-200";
        icon.textContent = "❌";
      } else {
        pill.className += "bg-amber-950/90 border-amber-500/60 text-amber-200";
        icon.textContent = "📍";
      }

      label.textContent = text;
      toast.classList.remove("hidden");

      clearTimeout(feedbackTimeout);
      feedbackTimeout = setTimeout(() => {
        toast.classList.add("hidden");
      }, 2000);
    }

    // =========================================================================
    // CONTROLS & FULLSCREEN HANDLERS
    // =========================================================================
    function bindControls() {
      document.getElementById("hint-btn").addEventListener("click", useHint);
      document.getElementById("skip-btn").addEventListener("click", skipQuestion);
      document.getElementById("restart-btn").addEventListener("click", startNewGame);
      document.getElementById("restart-btn-mobile").addEventListener("click", startNewGame);
      document.getElementById("play-again-btn").addEventListener("click", startNewGame);
      document.getElementById("mode-select").addEventListener("change", startNewGame);

      // Bottom-left + / - zoom buttons
      document.getElementById("zoom-in-btn").addEventListener("click", () => {
        if (map) map.zoomIn();
      });
      document.getElementById("zoom-out-btn").addEventListener("click", () => {
        if (map) map.zoomOut();
      });

      // Bottom-left Fullscreen toggle
      const fullscreenBtn = document.getElementById("fullscreen-btn");
      const enterIcon = document.getElementById("fullscreen-enter-icon");
      const exitIcon = document.getElementById("fullscreen-exit-icon");
      const container = document.getElementById("game-container");

      fullscreenBtn.addEventListener("click", async () => {
        try {
          if (!document.fullscreenElement) {
            await container.requestFullscreen();
          } else {
            await document.exitFullscreen();
          }
        } catch (err) {
          console.warn("Fullscreen request blocked:", err);
        }
      });

      document.addEventListener("fullscreenchange", () => {
        const isFs = Boolean(document.fullscreenElement);
        enterIcon.classList.toggle("hidden", isFs);
        exitIcon.classList.toggle("hidden", !isFs);
        setTimeout(() => {
          if (map) map.invalidateSize();
        }, 120);
      });

      // Toggle Microstate Pins visibility
      const microBtn = document.getElementById("toggle-microstates-btn");
      const microIndicator = document.getElementById("microstate-dot-indicator");
      microBtn.addEventListener("click", () => {
        state.showMicrostatePins = !state.showMicrostatePins;
        if (state.showMicrostatePins) {
          map.addLayer(microstateLayerGroup);
          microIndicator.classList.remove("bg-slate-500");
          microIndicator.classList.add("bg-indigo-400");
        } else {
          map.removeLayer(microstateLayerGroup);
          microIndicator.classList.remove("bg-indigo-400");
          microIndicator.classList.add("bg-slate-500");
        }
      });

      window.addEventListener("resize", () => {
        if (map) map.invalidateSize();
      });
    }

    // Boot application
    window.addEventListener("DOMContentLoaded", () => {
      initMap();
      bindControls();
      loadWorldBoundaries();
    });