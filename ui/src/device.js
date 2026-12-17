// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-ACID · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var A = {"STEPS":16,"PAT":0,"PAT_STRIDE":5,"METER_STEP":0,"LEN":128,"M_FC":1,"M_AMP":2,"M_MEG":3,"M_ACAP":4,"M_PITCH":5,"M_SCPOS":6,"M_ACC":7,"M_FS":8,"M_GATE":9,"M_NTRIG":10,"SCOPE":32,"SCOPE_LEN":512};
var SYNTH = [{"k":"tune","n":"Tune","s":"Tune","type":"float","min":-12,"max":12,"init":0,"unit":"st","gen":"tune","scale":1},{"k":"cutoff","n":"Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"cutoff","scale":0.01},{"k":"resonance","n":"Resonance","s":"Reso","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"resonance","scale":0.01},{"k":"envmod","n":"Env Mod","s":"Env Mod","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"envmod","scale":0.01},{"k":"decay","n":"Decay","s":"Decay","type":"float","min":0,"max":100,"init":35,"unit":"pct","gen":"decay","scale":0.01},{"k":"accent","n":"Accent","s":"Accent","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"accent","scale":0.01},{"k":"sub","n":"Sub Osc","s":"Sub","type":"float","min":0,"max":100,"init":40,"unit":"pct","gen":"sublevel","scale":0.01},{"k":"drive","n":"Drive","s":"Drive","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"drive","scale":0.01},{"k":"tone","n":"Tone","s":"Tone","type":"float","min":0,"max":100,"init":60,"unit":"pct","gen":"tone","scale":0.01},{"k":"volume","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":58,"unit":"pct","gen":"volume","scale":0.01},{"k":"swing","n":"Swing","s":"Swing","type":"float","min":0,"max":100,"init":0,"unit":"pct","gen":"swing","scale":0.01},{"k":"gatelen","n":"Gate Length","s":"Gate","type":"float","min":5,"max":95,"init":55,"unit":"pct","gen":"gatelen","scale":0.01}];
var SWITCHES = [{"k":"wave","n":"Waveform","s":"Wave","type":"enum","e":["Saw","Square"],"init":0,"gen":"waveform","ui":"tab"},{"k":"extend","n":"Extend","s":"Extend","type":"enum","e":["Off","On"],"init":0,"gen":"extend","ui":"text"},{"k":"octave","n":"Octave","s":"Octave","type":"enum","e":["0","-1","-2"],"init":1,"gen":"octshift","scale":-12,"ui":"tab"},{"k":"seqon","n":"Sequencer","s":"Seq","type":"enum","e":["Off","On"],"init":1,"gen":"seqon","ui":"text"},{"k":"sync","n":"Sequencer Sync","s":"Sync","type":"enum","e":["Free","Live"],"init":1,"gen":"sync","ui":"tab"},{"k":"bpm","n":"Free Tempo","s":"BPM","type":"float","min":40,"max":220,"init":126,"unit":"float","gen":"bpm","ui":"numbox"},{"k":"seqlen","n":"Steps","s":"Steps","type":"float","min":1,"max":16,"init":16,"unit":"int","gen":"seqlen","ui":"numbox"}];
var STEP = [{"k":"note","n":"Note","s":"Note","type":"enum","e":["C","C#","D","D#","E","F","F#","G","G#","A","A#","B","C+"],"init":0},{"k":"oct","n":"Octave","s":"Oct","type":"enum","e":["-1","0","+1"],"init":1},{"k":"acc","n":"Accent","s":"Acc","type":"enum","e":["Off","On"],"init":0},{"k":"slide","n":"Slide","s":"Slide","type":"enum","e":["Off","On"],"init":0},{"k":"gate","n":"Gate","s":"Gate","type":"enum","e":["Off","On"],"init":1}];
var DEFAULT_PATTERN = [{"note":0,"oct":1,"acc":0,"slide":0,"gate":1},{"note":0,"oct":1,"acc":1,"slide":0,"gate":1},{"note":0,"oct":2,"acc":0,"slide":0,"gate":1},{"note":0,"oct":1,"acc":0,"slide":0,"gate":1},{"note":3,"oct":1,"acc":0,"slide":1,"gate":1},{"note":5,"oct":1,"acc":0,"slide":0,"gate":1},{"note":0,"oct":1,"acc":0,"slide":0,"gate":1},{"note":10,"oct":0,"acc":1,"slide":0,"gate":1},{"note":0,"oct":1,"acc":0,"slide":0,"gate":1},{"note":0,"oct":2,"acc":0,"slide":0,"gate":1},{"note":7,"oct":1,"acc":0,"slide":0,"gate":1},{"note":0,"oct":1,"acc":0,"slide":0,"gate":0},{"note":0,"oct":1,"acc":0,"slide":0,"gate":1},{"note":0,"oct":2,"acc":0,"slide":1,"gate":1},{"note":0,"oct":2,"acc":0,"slide":0,"gate":1},{"note":3,"oct":1,"acc":1,"slide":0,"gate":1}];
var FACTORY = [{"name":"Bass","presets":[{"n":"Init","s":{"wave":0,"tune":0,"cutoff":35,"resonance":60,"envmod":60,"decay":35,"accent":60,"sub":40,"drive":0,"tone":60,"volume":58,"extend":0,"octave":1}},{"n":"Chrome Venom","s":{"wave":0,"tune":0,"cutoff":24,"resonance":78,"envmod":60,"decay":38,"accent":70,"sub":15,"drive":25,"tone":58,"volume":47,"extend":0,"octave":0}},{"n":"Black Reactor","s":{"wave":1,"tune":0,"cutoff":12,"resonance":70,"envmod":72,"decay":68,"accent":50,"sub":50,"drive":35,"tone":42,"volume":40,"extend":1,"octave":1}},{"n":"Toxic Core","s":{"wave":0,"tune":0,"cutoff":22,"resonance":78,"envmod":62,"decay":36,"accent":85,"sub":30,"drive":58,"tone":50,"volume":52,"extend":0,"octave":1}},{"n":"Berlin Melt","s":{"wave":0,"tune":0,"cutoff":24,"resonance":84,"envmod":55,"decay":60,"accent":55,"sub":30,"drive":22,"tone":45,"volume":41,"extend":0,"octave":1}},{"n":"Neon Corrosion","s":{"wave":1,"tune":0,"cutoff":30,"resonance":82,"envmod":60,"decay":28,"accent":60,"sub":15,"drive":45,"tone":63,"volume":45,"extend":0,"octave":0}},{"n":"Iron Serpent","s":{"wave":1,"tune":0,"cutoff":20,"resonance":62,"envmod":66,"decay":32,"accent":90,"sub":40,"drive":80,"tone":40,"volume":56,"extend":0,"octave":1}},{"n":"Reactor Lime","s":{"wave":0,"tune":0,"cutoff":24,"resonance":80,"envmod":85,"decay":55,"accent":85,"sub":30,"drive":30,"tone":52,"volume":44,"extend":1,"octave":1}},{"n":"Concrete Acid","s":{"wave":0,"tune":0,"cutoff":26,"resonance":66,"envmod":66,"decay":22,"accent":80,"sub":40,"drive":80,"tone":35,"volume":58,"extend":0,"octave":1}},{"n":"Voltage Fang","s":{"wave":1,"tune":0,"cutoff":30,"resonance":84,"envmod":85,"decay":45,"accent":75,"sub":30,"drive":50,"tone":57,"volume":47,"extend":1,"octave":1}},{"n":"Yellow Hazard","s":{"wave":0,"tune":0,"cutoff":20,"resonance":80,"envmod":68,"decay":40,"accent":75,"sub":35,"drive":15,"tone":55,"volume":39,"extend":0,"octave":1}},{"n":"Furnace Line","s":{"wave":1,"tune":0,"cutoff":15,"resonance":56,"envmod":66,"decay":44,"accent":98,"sub":50,"drive":79,"tone":40,"volume":55,"extend":0,"octave":1}},{"n":"Chrome Bite","s":{"wave":0,"tune":0,"cutoff":19,"resonance":72,"envmod":60,"decay":50,"accent":78,"sub":25,"drive":17,"tone":58,"volume":42,"extend":0,"octave":0}},{"n":"Toxic Pressure","s":{"wave":1,"tune":0,"cutoff":28,"resonance":82,"envmod":62,"decay":26,"accent":75,"sub":30,"drive":80,"tone":54,"volume":56,"extend":0,"octave":1}},{"n":"Basement Resin","s":{"wave":1,"tune":0,"cutoff":18,"resonance":74,"envmod":72,"decay":58,"accent":40,"sub":50,"drive":40,"tone":35,"volume":42,"extend":1,"octave":1}},{"n":"Cyber Venom","s":{"wave":1,"tune":0,"cutoff":26,"resonance":55,"envmod":50,"decay":32,"accent":60,"sub":55,"drive":20,"tone":55,"volume":33,"extend":0,"octave":1}},{"n":"Steel Squelch","s":{"wave":0,"tune":0,"cutoff":30,"resonance":65,"envmod":66,"decay":38,"accent":84,"sub":30,"drive":80,"tone":40,"volume":59,"extend":0,"octave":1}},{"n":"Acid Furnace","s":{"wave":0,"tune":0,"cutoff":22,"resonance":80,"envmod":66,"decay":20,"accent":100,"sub":40,"drive":55,"tone":52,"volume":50,"extend":0,"octave":1}},{"n":"Night Corrosion","s":{"wave":0,"tune":0,"cutoff":7,"resonance":64,"envmod":72,"decay":80,"accent":58,"sub":60,"drive":2,"tone":37,"volume":37,"extend":1,"octave":1}},{"n":"Viper Circuit","s":{"wave":1,"tune":0,"cutoff":28,"resonance":66,"envmod":76,"decay":14,"accent":70,"sub":35,"drive":15,"tone":60,"volume":31,"extend":0,"octave":1}},{"n":"Asphalt Melt","s":{"wave":0,"tune":0,"cutoff":22,"resonance":73,"envmod":72,"decay":74,"accent":44,"sub":40,"drive":55,"tone":35,"volume":50,"extend":1,"octave":1}},{"n":"Green Reactor","s":{"wave":0,"tune":0,"cutoff":19,"resonance":74,"envmod":85,"decay":67,"accent":93,"sub":40,"drive":22,"tone":52,"volume":39,"extend":1,"octave":1}},{"n":"Pressure Valve","s":{"wave":0,"tune":0,"cutoff":18,"resonance":60,"envmod":50,"decay":42,"accent":60,"sub":75,"drive":32,"tone":53,"volume":39,"extend":0,"octave":1}},{"n":"Rust Venom","s":{"wave":0,"tune":0,"cutoff":24,"resonance":68,"envmod":66,"decay":48,"accent":78,"sub":45,"drive":76,"tone":35,"volume":56,"extend":0,"octave":1}},{"n":"Cyber Acid","s":{"wave":0,"tune":0,"cutoff":32,"resonance":59,"envmod":50,"decay":22,"accent":50,"sub":55,"drive":30,"tone":55,"volume":39,"extend":0,"octave":1}},{"n":"Titanium Bite","s":{"wave":0,"tune":0,"cutoff":34,"resonance":70,"envmod":76,"decay":4,"accent":60,"sub":35,"drive":40,"tone":55,"volume":45,"extend":0,"octave":1}},{"n":"Lunar Squelch","s":{"wave":1,"tune":0,"cutoff":34,"resonance":83,"envmod":85,"decay":61,"accent":79,"sub":20,"drive":45,"tone":57,"volume":44,"extend":1,"octave":1}},{"n":"Caustic Bass","s":{"wave":0,"tune":0,"cutoff":17,"resonance":72,"envmod":62,"decay":48,"accent":93,"sub":40,"drive":50,"tone":50,"volume":48,"extend":0,"octave":1}},{"n":"Dark Alloy","s":{"wave":0,"tune":0,"cutoff":4,"resonance":62,"envmod":72,"decay":56,"accent":60,"sub":50,"drive":36,"tone":35,"volume":42,"extend":1,"octave":1}},{"n":"Reactor Teeth","s":{"wave":1,"tune":0,"cutoff":16,"resonance":72,"envmod":85,"decay":43,"accent":95,"sub":30,"drive":51,"tone":52,"volume":47,"extend":1,"octave":1}},{"n":"Acid Plasma","s":{"wave":1,"tune":0,"cutoff":32,"resonance":81,"envmod":62,"decay":42,"accent":79,"sub":20,"drive":80,"tone":55,"volume":56,"extend":0,"octave":1}},{"n":"Tunnel Venom","s":{"wave":1,"tune":0,"cutoff":16,"resonance":76,"envmod":72,"decay":84,"accent":38,"sub":55,"drive":4,"tone":37,"volume":29,"extend":1,"octave":1}},{"n":"Chrome Slime","s":{"wave":1,"tune":0,"cutoff":34,"resonance":81,"envmod":60,"decay":44,"accent":64,"sub":5,"drive":40,"tone":58,"volume":44,"extend":0,"octave":0}},{"n":"Brutal Resin","s":{"wave":1,"tune":0,"cutoff":30,"resonance":88,"envmod":55,"decay":50,"accent":45,"sub":30,"drive":37,"tone":55,"volume":42,"extend":0,"octave":1}},{"n":"Neon Toxin","s":{"wave":0,"tune":0,"cutoff":16,"resonance":70,"envmod":60,"decay":26,"accent":80,"sub":15,"drive":41,"tone":63,"volume":50,"extend":0,"octave":0}},{"n":"Psy Corrosion","s":{"wave":1,"tune":0,"cutoff":26,"resonance":84,"envmod":68,"decay":30,"accent":65,"sub":35,"drive":25,"tone":60,"volume":36,"extend":0,"octave":1}},{"n":"Acid Granite","s":{"wave":0,"tune":0,"cutoff":24,"resonance":64,"envmod":50,"decay":32,"accent":50,"sub":75,"drive":52,"tone":40,"volume":47,"extend":0,"octave":1}},{"n":"Mercury Fang","s":{"wave":0,"tune":0,"cutoff":19,"resonance":78,"envmod":55,"decay":72,"accent":63,"sub":40,"drive":4,"tone":55,"volume":39,"extend":0,"octave":1}},{"n":"Concrete Venom","s":{"wave":1,"tune":0,"cutoff":15,"resonance":74,"envmod":68,"decay":52,"accent":83,"sub":45,"drive":22,"tone":55,"volume":34,"extend":0,"octave":1}},{"n":"Carbon Squelch","s":{"wave":1,"tune":0,"cutoff":21,"resonance":49,"envmod":50,"decay":44,"accent":68,"sub":65,"drive":12,"tone":55,"volume":29,"extend":0,"octave":1}},{"n":"Liquid Hazard","s":{"wave":1,"tune":0,"cutoff":23,"resonance":60,"envmod":76,"decay":26,"accent":78,"sub":45,"drive":7,"tone":55,"volume":28,"extend":0,"octave":1}},{"n":"Rave Reactor","s":{"wave":1,"tune":0,"cutoff":28,"resonance":86,"envmod":85,"decay":71,"accent":73,"sub":35,"drive":42,"tone":56,"volume":44,"extend":1,"octave":1}},{"n":"Black Squelch","s":{"wave":0,"tune":0,"cutoff":13,"resonance":54,"envmod":50,"decay":54,"accent":68,"sub":85,"drive":24,"tone":38,"volume":36,"extend":0,"octave":1}},{"n":"Acid Voltage","s":{"wave":1,"tune":0,"cutoff":30,"resonance":83,"envmod":68,"decay":46,"accent":69,"sub":25,"drive":30,"tone":55,"volume":39,"extend":0,"octave":1}},{"n":"Steel Venom","s":{"wave":1,"tune":0,"cutoff":12,"resonance":72,"envmod":68,"decay":28,"accent":85,"sub":35,"drive":36,"tone":55,"volume":41,"extend":0,"octave":1}},{"n":"Plasma Bite","s":{"wave":0,"tune":0,"cutoff":14,"resonance":70,"envmod":62,"decay":24,"accent":95,"sub":30,"drive":74,"tone":55,"volume":56,"extend":0,"octave":1}},{"n":"Hypno Acid","s":{"wave":0,"tune":0,"cutoff":36,"resonance":58,"envmod":50,"decay":38,"accent":54,"sub":45,"drive":15,"tone":45,"volume":38,"extend":0,"octave":1}},{"n":"Psycho Lime","s":{"wave":1,"tune":0,"cutoff":24,"resonance":86,"envmod":68,"decay":56,"accent":63,"sub":40,"drive":9,"tone":60,"volume":30,"extend":0,"octave":1}},{"n":"Warehouse Acid","s":{"wave":0,"tune":0,"cutoff":38,"resonance":69,"envmod":76,"decay":20,"accent":64,"sub":25,"drive":30,"tone":55,"volume":44,"extend":0,"octave":1}},{"n":"Brutal Chrome","s":{"wave":0,"tune":0,"cutoff":28,"resonance":84,"envmod":60,"decay":54,"accent":58,"sub":20,"drive":34,"tone":58,"volume":47,"extend":0,"octave":0}},{"n":"Terminal Venom","s":{"wave":1,"tune":0,"cutoff":34,"resonance":87,"envmod":55,"decay":66,"accent":49,"sub":20,"drive":37,"tone":60,"volume":42,"extend":0,"octave":1}},{"n":"Deep Carbon","s":{"wave":1,"tune":0,"cutoff":4,"resonance":8,"envmod":10,"decay":50,"accent":20,"sub":90,"drive":0,"tone":45,"volume":36,"extend":0,"octave":1}},{"n":"Low Matter","s":{"wave":0,"tune":0,"cutoff":8,"resonance":24,"envmod":25,"decay":55,"accent":30,"sub":75,"drive":10,"tone":40,"volume":33,"extend":0,"octave":1}},{"n":"Dark Gravity","s":{"wave":1,"tune":0,"cutoff":10,"resonance":12,"envmod":10,"decay":40,"accent":10,"sub":90,"drive":20,"tone":35,"volume":33,"extend":0,"octave":1}},{"n":"Sub Terrain","s":{"wave":0,"tune":0,"cutoff":9,"resonance":22,"envmod":50,"decay":18,"accent":40,"sub":70,"drive":0,"tone":43,"volume":47,"extend":0,"octave":1}},{"n":"Black Mass","s":{"wave":1,"tune":0,"cutoff":12,"resonance":30,"envmod":30,"decay":40,"accent":50,"sub":75,"drive":65,"tone":42,"volume":50,"extend":0,"octave":1}},{"n":"Deep Resin","s":{"wave":1,"tune":0,"cutoff":0,"resonance":2,"envmod":10,"decay":62,"accent":28,"sub":100,"drive":0,"tone":45,"volume":39,"extend":0,"octave":1}},{"n":"Low Voltage","s":{"wave":1,"tune":0,"cutoff":14,"resonance":28,"envmod":25,"decay":45,"accent":20,"sub":75,"drive":20,"tone":45,"volume":33,"extend":0,"octave":1}},{"n":"Night Matter","s":{"wave":0,"tune":0,"cutoff":8,"resonance":11,"envmod":10,"decay":72,"accent":14,"sub":80,"drive":18,"tone":40,"volume":34,"extend":0,"octave":1}},{"n":"Carbon Floor","s":{"wave":1,"tune":0,"cutoff":10,"resonance":20,"envmod":40,"decay":18,"accent":60,"sub":80,"drive":18,"tone":53,"volume":31,"extend":0,"octave":1}},{"n":"Deep Alloy","s":{"wave":1,"tune":0,"cutoff":0,"resonance":0,"envmod":10,"decay":38,"accent":30,"sub":90,"drive":26,"tone":37,"volume":38,"extend":0,"octave":1}},{"n":"Shadow Weight","s":{"wave":0,"tune":0,"cutoff":3,"resonance":18,"envmod":25,"decay":67,"accent":38,"sub":85,"drive":2,"tone":40,"volume":34,"extend":0,"octave":1}},{"n":"Sub Chrome","s":{"wave":1,"tune":0,"cutoff":6,"resonance":12,"envmod":30,"decay":30,"accent":45,"sub":85,"drive":5,"tone":46,"volume":26,"extend":0,"octave":1}},{"n":"Low Pressure","s":{"wave":1,"tune":0,"cutoff":18,"resonance":27,"envmod":25,"decay":61,"accent":24,"sub":65,"drive":25,"tone":40,"volume":34,"extend":0,"octave":1}},{"n":"Dark Current","s":{"wave":1,"tune":0,"cutoff":15,"resonance":26,"envmod":50,"decay":8,"accent":30,"sub":70,"drive":20,"tone":53,"volume":33,"extend":0,"octave":1}},{"n":"Basement Weight","s":{"wave":0,"tune":0,"cutoff":18,"resonance":34,"envmod":30,"decay":30,"accent":40,"sub":75,"drive":70,"tone":35,"volume":52,"extend":0,"octave":1}},{"n":"Deep Circuit","s":{"wave":1,"tune":0,"cutoff":8,"resonance":14,"envmod":10,"decay":66,"accent":8,"sub":95,"drive":0,"tone":45,"volume":34,"extend":0,"octave":1}},{"n":"Sub Reactor","s":{"wave":0,"tune":0,"cutoff":16,"resonance":24,"envmod":40,"decay":8,"accent":50,"sub":80,"drive":33,"tone":48,"volume":39,"extend":0,"octave":1}},{"n":"Black Current","s":{"wave":0,"tune":0,"cutoff":4,"resonance":16,"envmod":50,"decay":30,"accent":48,"sub":80,"drive":2,"tone":48,"volume":32,"extend":0,"octave":1}},{"n":"Low Resin","s":{"wave":0,"tune":0,"cutoff":0,"resonance":16,"envmod":25,"decay":43,"accent":40,"sub":75,"drive":16,"tone":45,"volume":34,"extend":0,"octave":1}},{"n":"Gravity Core","s":{"wave":0,"tune":0,"cutoff":12,"resonance":16,"envmod":30,"decay":20,"accent":35,"sub":85,"drive":25,"tone":51,"volume":36,"extend":0,"octave":1}},{"n":"Deep Mercury","s":{"wave":1,"tune":0,"cutoff":5,"resonance":14,"envmod":40,"decay":30,"accent":68,"sub":90,"drive":0,"tone":43,"volume":28,"extend":0,"octave":1}},{"n":"Sub Hazard","s":{"wave":1,"tune":0,"cutoff":7,"resonance":24,"envmod":30,"decay":52,"accent":58,"sub":85,"drive":60,"tone":46,"volume":48,"extend":0,"octave":1}},{"n":"Dark Chrome","s":{"wave":1,"tune":0,"cutoff":1,"resonance":6,"envmod":30,"decay":42,"accent":53,"sub":95,"drive":0,"tone":46,"volume":30,"extend":0,"octave":1}},{"n":"Low Reactor","s":{"wave":1,"tune":0,"cutoff":12,"resonance":30,"envmod":25,"decay":71,"accent":18,"sub":80,"drive":14,"tone":50,"volume":30,"extend":0,"octave":1}},{"n":"Underground Mass","s":{"wave":1,"tune":0,"cutoff":7,"resonance":15,"envmod":30,"decay":72,"accent":44,"sub":92,"drive":38,"tone":42,"volume":41,"extend":0,"octave":1}}]},{"name":"Leads","presets":[{"n":"Laser Venom","s":{"wave":0,"tune":0,"cutoff":30,"resonance":84,"envmod":70,"decay":38,"accent":85,"sub":0,"drive":40,"tone":56,"volume":56,"extend":0,"octave":0}},{"n":"Lime Scream","s":{"wave":0,"tune":12,"cutoff":26,"resonance":80,"envmod":65,"decay":42,"accent":80,"sub":0,"drive":35,"tone":55,"volume":56,"extend":0,"octave":0}},{"n":"Neon Fang","s":{"wave":1,"tune":12,"cutoff":45,"resonance":35,"envmod":30,"decay":60,"accent":40,"sub":0,"drive":30,"tone":55,"volume":39,"extend":0,"octave":0}},{"n":"Psycho Chrome","s":{"wave":0,"tune":12,"cutoff":22,"resonance":86,"envmod":80,"decay":70,"accent":60,"sub":0,"drive":30,"tone":55,"volume":58,"extend":1,"octave":0}},{"n":"Acid Laser","s":{"wave":1,"tune":0,"cutoff":36,"resonance":88,"envmod":70,"decay":28,"accent":75,"sub":0,"drive":58,"tone":57,"volume":50,"extend":0,"octave":0}},{"n":"Razor Lime","s":{"wave":0,"tune":12,"cutoff":40,"resonance":70,"envmod":40,"decay":25,"accent":60,"sub":0,"drive":30,"tone":60,"volume":59,"extend":0,"octave":0}},{"n":"Liquid Fang","s":{"wave":0,"tune":12,"cutoff":51,"resonance":39,"envmod":30,"decay":50,"accent":30,"sub":0,"drive":30,"tone":50,"volume":59,"extend":0,"octave":0}},{"n":"Cyber Scream","s":{"wave":1,"tune":12,"cutoff":32,"resonance":84,"envmod":65,"decay":32,"accent":70,"sub":0,"drive":63,"tone":59,"volume":53,"extend":0,"octave":0}},{"n":"Toxic Laser","s":{"wave":0,"tune":0,"cutoff":25,"resonance":78,"envmod":70,"decay":50,"accent":93,"sub":0,"drive":42,"tone":57,"volume":56,"extend":0,"octave":0}},{"n":"Psy Venom","s":{"wave":0,"tune":12,"cutoff":30,"resonance":75,"envmod":50,"decay":65,"accent":50,"sub":0,"drive":20,"tone":57,"volume":59,"extend":0,"octave":0}},{"n":"Chrome Scream","s":{"wave":0,"tune":12,"cutoff":21,"resonance":74,"envmod":65,"decay":54,"accent":88,"sub":0,"drive":27,"tone":55,"volume":56,"extend":0,"octave":0}},{"n":"Neon Razor","s":{"wave":1,"tune":12,"cutoff":46,"resonance":74,"envmod":40,"decay":15,"accent":50,"sub":0,"drive":25,"tone":64,"volume":39,"extend":0,"octave":0}},{"n":"Acid Fang","s":{"wave":1,"tune":12,"cutoff":36,"resonance":60,"envmod":45,"decay":55,"accent":70,"sub":0,"drive":70,"tone":45,"volume":55,"extend":0,"octave":0}},{"n":"Plasma Scream","s":{"wave":1,"tune":12,"cutoff":36,"resonance":83,"envmod":65,"decay":48,"accent":74,"sub":0,"drive":60,"tone":60,"volume":52,"extend":0,"octave":0}},{"n":"Lunar Venom","s":{"wave":1,"tune":12,"cutoff":36,"resonance":79,"envmod":50,"decay":55,"accent":40,"sub":0,"drive":30,"tone":57,"volume":41,"extend":0,"octave":0}},{"n":"Rave Corrosion","s":{"wave":0,"tune":12,"cutoff":42,"resonance":64,"envmod":45,"decay":45,"accent":60,"sub":0,"drive":75,"tone":50,"volume":66,"extend":0,"octave":0}},{"n":"Laser Resin","s":{"wave":1,"tune":0,"cutoff":40,"resonance":87,"envmod":70,"decay":44,"accent":79,"sub":0,"drive":55,"tone":52,"volume":48,"extend":0,"octave":0}},{"n":"Toxic Razor","s":{"wave":0,"tune":12,"cutoff":35,"resonance":64,"envmod":40,"decay":37,"accent":68,"sub":0,"drive":25,"tone":64,"volume":58,"extend":0,"octave":0}},{"n":"Hyper Lime","s":{"wave":1,"tune":12,"cutoff":28,"resonance":88,"envmod":80,"decay":60,"accent":50,"sub":0,"drive":40,"tone":55,"volume":45,"extend":1,"octave":0}},{"n":"Chrome Psycho","s":{"wave":0,"tune":12,"cutoff":17,"resonance":80,"envmod":80,"decay":82,"accent":68,"sub":0,"drive":22,"tone":55,"volume":56,"extend":1,"octave":0}},{"n":"Acid Siren","s":{"wave":1,"tune":12,"cutoff":32,"resonance":88,"envmod":80,"decay":76,"accent":54,"sub":0,"drive":45,"tone":54,"volume":47,"extend":1,"octave":0}},{"n":"Neon Venom","s":{"wave":1,"tune":12,"cutoff":40,"resonance":29,"envmod":30,"decay":72,"accent":48,"sub":0,"drive":22,"tone":55,"volume":36,"extend":0,"octave":0}},{"n":"Razor Resin","s":{"wave":1,"tune":12,"cutoff":50,"resonance":73,"envmod":40,"decay":31,"accent":54,"sub":0,"drive":45,"tone":60,"volume":47,"extend":0,"octave":0}},{"n":"Liquid Chrome","s":{"wave":0,"tune":12,"cutoff":55,"resonance":38,"envmod":30,"decay":66,"accent":34,"sub":0,"drive":35,"tone":50,"volume":58,"extend":0,"octave":0}},{"n":"Psy Laser","s":{"wave":0,"tune":0,"cutoff":22,"resonance":76,"envmod":70,"decay":26,"accent":95,"sub":0,"drive":46,"tone":57,"volume":56,"extend":0,"octave":0}},{"n":"Caustic Lead","s":{"wave":0,"tune":12,"cutoff":25,"resonance":69,"envmod":50,"decay":77,"accent":58,"sub":0,"drive":22,"tone":42,"volume":59,"extend":0,"octave":0}},{"n":"Rave Venom","s":{"wave":1,"tune":12,"cutoff":31,"resonance":54,"envmod":45,"decay":67,"accent":78,"sub":0,"drive":65,"tone":49,"volume":52,"extend":0,"octave":0}},{"n":"Acid Razor","s":{"wave":0,"tune":12,"cutoff":32,"resonance":62,"envmod":40,"decay":13,"accent":70,"sub":0,"drive":21,"tone":60,"volume":58,"extend":0,"octave":0}},{"n":"Ultraviolet Fang","s":{"wave":1,"tune":12,"cutoff":40,"resonance":78,"envmod":50,"decay":71,"accent":44,"sub":0,"drive":35,"tone":56,"volume":42,"extend":0,"octave":0}},{"n":"Neon Resin","s":{"wave":0,"tune":12,"cutoff":46,"resonance":63,"envmod":45,"decay":61,"accent":64,"sub":0,"drive":80,"tone":50,"volume":66,"extend":0,"octave":0}},{"n":"Toxic Chrome","s":{"wave":0,"tune":12,"cutoff":18,"resonance":72,"envmod":65,"decay":30,"accent":90,"sub":0,"drive":56,"tone":55,"volume":63,"extend":0,"octave":0}},{"n":"Psycho Fang","s":{"wave":0,"tune":12,"cutoff":14,"resonance":78,"envmod":80,"decay":58,"accent":70,"sub":0,"drive":36,"tone":55,"volume":59,"extend":1,"octave":0}},{"n":"Acid Cry","s":{"wave":0,"tune":12,"cutoff":22,"resonance":67,"envmod":50,"decay":53,"accent":60,"sub":0,"drive":26,"tone":52,"volume":59,"extend":0,"octave":0}},{"n":"Laser Corrosion","s":{"wave":1,"tune":0,"cutoff":34,"resonance":88,"envmod":70,"decay":54,"accent":73,"sub":0,"drive":44,"tone":57,"volume":45,"extend":0,"octave":0}},{"n":"Rave Razor","s":{"wave":1,"tune":12,"cutoff":44,"resonance":76,"envmod":40,"decay":41,"accent":48,"sub":0,"drive":27,"tone":64,"volume":40,"extend":0,"octave":0}},{"n":"Neon Anthem","s":{"wave":1,"tune":12,"cutoff":48,"resonance":45,"envmod":30,"decay":75,"accent":55,"sub":0,"drive":70,"tone":60,"volume":53,"extend":0,"octave":0}},{"n":"Chrome Anthem","s":{"wave":0,"tune":12,"cutoff":54,"resonance":49,"envmod":30,"decay":65,"accent":45,"sub":0,"drive":80,"tone":59,"volume":67,"extend":0,"octave":0}},{"n":"Acid Glory","s":{"wave":0,"tune":12,"cutoff":50,"resonance":55,"envmod":45,"decay":50,"accent":65,"sub":0,"drive":45,"tone":64,"volume":56,"extend":0,"octave":0}},{"n":"Hyper Venom","s":{"wave":0,"tune":12,"cutoff":42,"resonance":45,"envmod":70,"decay":28,"accent":65,"sub":0,"drive":30,"tone":65,"volume":52,"extend":0,"octave":0}},{"n":"Laser Crown","s":{"wave":1,"tune":12,"cutoff":32,"resonance":68,"envmod":60,"decay":60,"accent":75,"sub":0,"drive":78,"tone":53,"volume":56,"extend":0,"octave":0}},{"n":"Toxic Anthem","s":{"wave":1,"tune":12,"cutoff":43,"resonance":39,"envmod":30,"decay":87,"accent":63,"sub":0,"drive":67,"tone":55,"volume":53,"extend":0,"octave":0}},{"n":"Rave Crown","s":{"wave":0,"tune":12,"cutoff":38,"resonance":72,"envmod":60,"decay":50,"accent":65,"sub":0,"drive":80,"tone":53,"volume":66,"extend":0,"octave":0}},{"n":"Cyber Glory","s":{"wave":1,"tune":12,"cutoff":56,"resonance":59,"envmod":45,"decay":40,"accent":55,"sub":0,"drive":73,"tone":64,"volume":55,"extend":0,"octave":0}},{"n":"Psy Crown","s":{"wave":1,"tune":12,"cutoff":27,"resonance":62,"envmod":60,"decay":72,"accent":83,"sub":0,"drive":62,"tone":53,"volume":52,"extend":0,"octave":0}},{"n":"Neon Glory","s":{"wave":0,"tune":12,"cutoff":45,"resonance":49,"envmod":45,"decay":62,"accent":73,"sub":0,"drive":37,"tone":65,"volume":55,"extend":0,"octave":0}},{"n":"Acid Crown","s":{"wave":0,"tune":12,"cutoff":42,"resonance":71,"envmod":60,"decay":66,"accent":69,"sub":0,"drive":80,"tone":48,"volume":66,"extend":0,"octave":0}},{"n":"Chrome Glory","s":{"wave":1,"tune":12,"cutoff":60,"resonance":58,"envmod":45,"decay":56,"accent":59,"sub":0,"drive":60,"tone":64,"volume":50,"extend":0,"octave":0}},{"n":"Hyper Crown","s":{"wave":1,"tune":12,"cutoff":48,"resonance":49,"envmod":70,"decay":18,"accent":55,"sub":0,"drive":58,"tone":64,"volume":48,"extend":0,"octave":0}},{"n":"Laser Glory","s":{"wave":0,"tune":12,"cutoff":42,"resonance":47,"envmod":45,"decay":38,"accent":75,"sub":0,"drive":59,"tone":65,"volume":59,"extend":0,"octave":0}},{"n":"Rave Halo","s":{"wave":1,"tune":12,"cutoff":54,"resonance":61,"envmod":45,"decay":66,"accent":53,"sub":0,"drive":49,"tone":65,"volume":47,"extend":0,"octave":0}},{"n":"Toxic Crown","s":{"wave":1,"tune":12,"cutoff":24,"resonance":60,"envmod":60,"decay":48,"accent":85,"sub":0,"drive":80,"tone":48,"volume":56,"extend":0,"octave":0}},{"n":"Psy Halo","s":{"wave":0,"tune":12,"cutoff":37,"resonance":39,"envmod":70,"decay":40,"accent":73,"sub":0,"drive":22,"tone":65,"volume":50,"extend":0,"octave":0}},{"n":"Acid Halo","s":{"wave":0,"tune":12,"cutoff":58,"resonance":48,"envmod":30,"decay":81,"accent":49,"sub":0,"drive":75,"tone":59,"volume":66,"extend":0,"octave":0}},{"n":"Cyber Anthem","s":{"wave":1,"tune":12,"cutoff":40,"resonance":37,"envmod":30,"decay":63,"accent":65,"sub":0,"drive":66,"tone":60,"volume":52,"extend":0,"octave":0}},{"n":"Neon Crown","s":{"wave":0,"tune":12,"cutoff":50,"resonance":55,"envmod":60,"decay":50,"accent":63,"sub":0,"drive":45,"tone":60,"volume":55,"extend":0,"octave":0}}]},{"name":"Plucks","presets":[{"n":"Acid Needle","s":{"wave":0,"tune":12,"cutoff":40,"resonance":55,"envmod":70,"decay":12,"accent":50,"sub":0,"drive":10,"tone":60,"volume":59,"extend":0,"octave":0}},{"n":"Chrome Drop","s":{"wave":0,"tune":0,"cutoff":22,"resonance":72,"envmod":85,"decay":12,"accent":65,"sub":10,"drive":20,"tone":55,"volume":47,"extend":0,"octave":0}},{"n":"Neon Pin","s":{"wave":0,"tune":0,"cutoff":55,"resonance":20,"envmod":60,"decay":8,"accent":50,"sub":0,"drive":20,"tone":60,"volume":48,"extend":0,"octave":0}},{"n":"Toxic Point","s":{"wave":1,"tune":0,"cutoff":61,"resonance":24,"envmod":60,"decay":4,"accent":40,"sub":0,"drive":35,"tone":55,"volume":41,"extend":0,"octave":0}},{"n":"Psy Needle","s":{"wave":1,"tune":12,"cutoff":46,"resonance":59,"envmod":70,"decay":4,"accent":40,"sub":0,"drive":20,"tone":65,"volume":36,"extend":0,"octave":0}},{"n":"Lime Drop","s":{"wave":1,"tune":0,"cutoff":28,"resonance":76,"envmod":85,"decay":4,"accent":55,"sub":10,"drive":20,"tone":55,"volume":35,"extend":0,"octave":0}},{"n":"Cyber Pin","s":{"wave":0,"tune":0,"cutoff":50,"resonance":14,"envmod":60,"decay":20,"accent":58,"sub":0,"drive":0,"tone":55,"volume":73,"extend":0,"octave":1}},{"n":"Acid Spark","s":{"wave":0,"tune":0,"cutoff":32,"resonance":50,"envmod":80,"decay":14,"accent":70,"sub":5,"drive":40,"tone":43,"volume":52,"extend":0,"octave":0}},{"n":"Metal Point","s":{"wave":1,"tune":0,"cutoff":35,"resonance":35,"envmod":70,"decay":14,"accent":55,"sub":30,"drive":20,"tone":40,"volume":34,"extend":0,"octave":1}},{"n":"Neon Spark","s":{"wave":1,"tune":0,"cutoff":38,"resonance":54,"envmod":80,"decay":4,"accent":60,"sub":5,"drive":60,"tone":53,"volume":50,"extend":0,"octave":0}},{"n":"Chrome Needle","s":{"wave":0,"tune":12,"cutoff":35,"resonance":49,"envmod":70,"decay":24,"accent":58,"sub":0,"drive":2,"tone":60,"volume":64,"extend":0,"octave":1}},{"n":"Psy Spark","s":{"wave":0,"tune":0,"cutoff":27,"resonance":44,"envmod":80,"decay":26,"accent":78,"sub":15,"drive":42,"tone":53,"volume":50,"extend":0,"octave":1}},{"n":"Rave Pin","s":{"wave":1,"tune":0,"cutoff":65,"resonance":23,"envmod":60,"decay":14,"accent":44,"sub":0,"drive":43,"tone":59,"volume":44,"extend":0,"octave":0}},{"n":"Acid Quartz","s":{"wave":1,"tune":12,"cutoff":50,"resonance":58,"envmod":70,"decay":18,"accent":44,"sub":0,"drive":25,"tone":64,"volume":38,"extend":0,"octave":0}},{"n":"Toxic Drop","s":{"wave":0,"tune":0,"cutoff":17,"resonance":66,"envmod":85,"decay":24,"accent":73,"sub":20,"drive":27,"tone":55,"volume":45,"extend":0,"octave":1}},{"n":"Liquid Point","s":{"wave":0,"tune":0,"cutoff":47,"resonance":12,"envmod":60,"decay":4,"accent":60,"sub":0,"drive":6,"tone":55,"volume":50,"extend":0,"octave":0}},{"n":"Cyber Quartz","s":{"wave":0,"tune":12,"cutoff":32,"resonance":47,"envmod":70,"decay":4,"accent":60,"sub":0,"drive":6,"tone":60,"volume":63,"extend":0,"octave":0}},{"n":"Neon Needle","s":{"wave":1,"tune":12,"cutoff":44,"resonance":61,"envmod":70,"decay":28,"accent":38,"sub":0,"drive":14,"tone":65,"volume":34,"extend":0,"octave":1}},{"n":"Dark Spark","s":{"wave":1,"tune":0,"cutoff":42,"resonance":53,"envmod":80,"decay":20,"accent":64,"sub":0,"drive":55,"tone":43,"volume":48,"extend":0,"octave":0}},{"n":"Acid Pin","s":{"wave":1,"tune":0,"cutoff":59,"resonance":26,"envmod":60,"decay":24,"accent":38,"sub":0,"drive":0,"tone":50,"volume":47,"extend":0,"octave":1}},{"n":"Chrome Quartz","s":{"wave":0,"tune":12,"cutoff":48,"resonance":51,"envmod":70,"decay":6,"accent":56,"sub":0,"drive":40,"tone":65,"volume":53,"extend":0,"octave":0}},{"n":"Lime Spark","s":{"wave":0,"tune":0,"cutoff":24,"resonance":42,"envmod":80,"decay":4,"accent":80,"sub":5,"drive":56,"tone":48,"volume":56,"extend":0,"octave":0}},{"n":"Psy Point","s":{"wave":0,"tune":0,"cutoff":63,"resonance":16,"envmod":60,"decay":4,"accent":56,"sub":0,"drive":30,"tone":60,"volume":48,"extend":0,"octave":0}},{"n":"Rave Quartz","s":{"wave":0,"tune":0,"cutoff":41,"resonance":39,"envmod":70,"decay":4,"accent":45,"sub":30,"drive":38,"tone":54,"volume":45,"extend":0,"octave":1}},{"n":"Metal Needle","s":{"wave":1,"tune":0,"cutoff":30,"resonance":29,"envmod":70,"decay":26,"accent":63,"sub":40,"drive":17,"tone":50,"volume":31,"extend":0,"octave":0}},{"n":"Acid Crystal","s":{"wave":0,"tune":0,"cutoff":45,"resonance":38,"envmod":70,"decay":20,"accent":49,"sub":20,"drive":25,"tone":54,"volume":44,"extend":0,"octave":1}},{"n":"Neon Point","s":{"wave":1,"tune":0,"cutoff":32,"resonance":75,"envmod":85,"decay":18,"accent":59,"sub":0,"drive":35,"tone":60,"volume":42,"extend":0,"octave":0}},{"n":"Black Quartz","s":{"wave":1,"tune":0,"cutoff":27,"resonance":27,"envmod":70,"decay":4,"accent":65,"sub":30,"drive":26,"tone":40,"volume":36,"extend":0,"octave":1}},{"n":"Toxic Spark","s":{"wave":1,"tune":0,"cutoff":36,"resonance":56,"envmod":80,"decay":30,"accent":58,"sub":10,"drive":44,"tone":48,"volume":45,"extend":0,"octave":1}},{"n":"Cyber Needle","s":{"wave":0,"tune":0,"cutoff":14,"resonance":64,"envmod":85,"decay":4,"accent":75,"sub":10,"drive":16,"tone":55,"volume":47,"extend":0,"octave":0}}]},{"name":"Stabs","presets":[{"n":"Acid Block","s":{"wave":1,"tune":0,"cutoff":34,"resonance":40,"envmod":70,"decay":20,"accent":95,"sub":30,"drive":65,"tone":48,"volume":50,"extend":0,"octave":1}},{"n":"Chrome Hit","s":{"wave":1,"tune":0,"cutoff":48,"resonance":55,"envmod":65,"decay":20,"accent":90,"sub":0,"drive":75,"tone":58,"volume":55,"extend":0,"octave":0}},{"n":"Neon Cut","s":{"wave":0,"tune":0,"cutoff":30,"resonance":75,"envmod":80,"decay":22,"accent":95,"sub":0,"drive":50,"tone":60,"volume":56,"extend":0,"octave":0}},{"n":"Toxic Block","s":{"wave":0,"tune":0,"cutoff":40,"resonance":44,"envmod":70,"decay":10,"accent":85,"sub":30,"drive":80,"tone":38,"volume":58,"extend":0,"octave":1}},{"n":"Psy Hit","s":{"wave":1,"tune":0,"cutoff":54,"resonance":59,"envmod":65,"decay":10,"accent":80,"sub":0,"drive":70,"tone":63,"volume":53,"extend":0,"octave":0}},{"n":"Acid Chisel","s":{"wave":1,"tune":0,"cutoff":36,"resonance":79,"envmod":80,"decay":12,"accent":85,"sub":0,"drive":50,"tone":55,"volume":47,"extend":0,"octave":0}},{"n":"Rave Block","s":{"wave":1,"tune":0,"cutoff":29,"resonance":34,"envmod":70,"decay":32,"accent":100,"sub":40,"drive":75,"tone":52,"volume":53,"extend":0,"octave":0}},{"n":"Metal Cut","s":{"wave":1,"tune":0,"cutoff":25,"resonance":69,"envmod":80,"decay":34,"accent":100,"sub":0,"drive":52,"tone":47,"volume":48,"extend":0,"octave":1}},{"n":"Chrome Chisel","s":{"wave":1,"tune":0,"cutoff":40,"resonance":78,"envmod":80,"decay":28,"accent":89,"sub":0,"drive":65,"tone":60,"volume":52,"extend":0,"octave":0}},{"n":"Lime Hit","s":{"wave":0,"tune":0,"cutoff":43,"resonance":49,"envmod":65,"decay":32,"accent":98,"sub":0,"drive":42,"tone":58,"volume":53,"extend":0,"octave":1}},{"n":"Neon Chisel","s":{"wave":0,"tune":0,"cutoff":22,"resonance":67,"envmod":80,"decay":10,"accent":100,"sub":0,"drive":46,"tone":60,"volume":56,"extend":0,"octave":0}},{"n":"Acid Cut","s":{"wave":1,"tune":0,"cutoff":34,"resonance":81,"envmod":80,"decay":38,"accent":83,"sub":0,"drive":24,"tone":50,"volume":38,"extend":0,"octave":1}},{"n":"Psy Block","s":{"wave":0,"tune":0,"cutoff":44,"resonance":43,"envmod":70,"decay":26,"accent":89,"sub":20,"drive":80,"tone":53,"volume":59,"extend":0,"octave":1}},{"n":"Toxic Chisel","s":{"wave":1,"tune":0,"cutoff":12,"resonance":45,"envmod":55,"decay":26,"accent":85,"sub":60,"drive":65,"tone":42,"volume":50,"extend":0,"octave":1}},{"n":"Black Hit","s":{"wave":1,"tune":0,"cutoff":8,"resonance":58,"envmod":65,"decay":26,"accent":84,"sub":70,"drive":55,"tone":38,"volume":47,"extend":0,"octave":1}},{"n":"Acid Stone","s":{"wave":0,"tune":0,"cutoff":18,"resonance":55,"envmod":55,"decay":16,"accent":75,"sub":60,"drive":60,"tone":50,"volume":50,"extend":0,"octave":0}},{"n":"Rave Chisel","s":{"wave":1,"tune":0,"cutoff":7,"resonance":39,"envmod":55,"decay":38,"accent":93,"sub":70,"drive":60,"tone":46,"volume":48,"extend":0,"octave":0}},{"n":"Chrome Block","s":{"wave":1,"tune":0,"cutoff":26,"resonance":32,"envmod":70,"decay":8,"accent":100,"sub":30,"drive":71,"tone":52,"volume":52,"extend":0,"octave":1}},{"n":"Neon Stone","s":{"wave":0,"tune":0,"cutoff":22,"resonance":48,"envmod":55,"decay":32,"accent":79,"sub":50,"drive":75,"tone":47,"volume":55,"extend":0,"octave":1}},{"n":"Reactor Hit","s":{"wave":0,"tune":0,"cutoff":40,"resonance":47,"envmod":65,"decay":8,"accent":100,"sub":0,"drive":76,"tone":63,"volume":63,"extend":0,"octave":0}}]},{"name":"Textures","presets":[{"n":"Acid Vapor","s":{"wave":0,"tune":12,"cutoff":26,"resonance":88,"envmod":55,"decay":90,"accent":40,"sub":0,"drive":10,"tone":41,"volume":63,"extend":1,"octave":0}},{"n":"Chrome Mist","s":{"wave":1,"tune":12,"cutoff":32,"resonance":88,"envmod":55,"decay":80,"accent":30,"sub":0,"drive":40,"tone":36,"volume":47,"extend":1,"octave":0}},{"n":"Neon Air","s":{"wave":0,"tune":12,"cutoff":40,"resonance":92,"envmod":60,"decay":12,"accent":50,"sub":0,"drive":25,"tone":57,"volume":59,"extend":0,"octave":0}},{"n":"Toxic Vapor","s":{"wave":0,"tune":12,"cutoff":21,"resonance":82,"envmod":55,"decay":95,"accent":48,"sub":0,"drive":32,"tone":38,"volume":61,"extend":1,"octave":0}},{"n":"Psy Mist","s":{"wave":1,"tune":12,"cutoff":36,"resonance":88,"envmod":55,"decay":95,"accent":34,"sub":0,"drive":35,"tone":51,"volume":44,"extend":1,"octave":0}},{"n":"Resonant Glass","s":{"wave":0,"tune":12,"cutoff":40,"resonance":92,"envmod":15,"decay":85,"accent":30,"sub":0,"drive":0,"tone":45,"volume":94,"extend":0,"octave":0}},{"n":"Acid Haze","s":{"wave":1,"tune":12,"cutoff":28,"resonance":86,"envmod":30,"decay":85,"accent":40,"sub":0,"drive":45,"tone":44,"volume":48,"extend":0,"octave":0}},{"n":"Metal Vapor","s":{"wave":0,"tune":12,"cutoff":18,"resonance":80,"envmod":55,"decay":78,"accent":50,"sub":0,"drive":41,"tone":46,"volume":63,"extend":1,"octave":0}},{"n":"Lunar Glass","s":{"wave":0,"tune":12,"cutoff":46,"resonance":94,"envmod":15,"decay":75,"accent":20,"sub":0,"drive":10,"tone":45,"volume":56,"extend":0,"octave":0}},{"n":"Chrome Haze","s":{"wave":0,"tune":12,"cutoff":34,"resonance":88,"envmod":30,"decay":75,"accent":30,"sub":0,"drive":45,"tone":39,"volume":63,"extend":0,"octave":0}},{"n":"Neon Vapor","s":{"wave":1,"tune":12,"cutoff":32,"resonance":88,"envmod":35,"decay":70,"accent":45,"sub":0,"drive":25,"tone":59,"volume":41,"extend":0,"octave":0}},{"n":"Black Mist","s":{"wave":0,"tune":12,"cutoff":38,"resonance":88,"envmod":35,"decay":60,"accent":35,"sub":0,"drive":45,"tone":45,"volume":63,"extend":0,"octave":0}},{"n":"Acid Glass","s":{"wave":0,"tune":12,"cutoff":35,"resonance":86,"envmod":15,"decay":95,"accent":38,"sub":0,"drive":0,"tone":50,"volume":94,"extend":0,"octave":0}},{"n":"Psy Haze","s":{"wave":1,"tune":12,"cutoff":23,"resonance":80,"envmod":30,"decay":95,"accent":48,"sub":0,"drive":37,"tone":49,"volume":45,"extend":0,"octave":0}},{"n":"Carbon Air","s":{"wave":1,"tune":12,"cutoff":46,"resonance":94,"envmod":60,"decay":4,"accent":40,"sub":0,"drive":25,"tone":52,"volume":39,"extend":0,"octave":0}},{"n":"Toxic Glass","s":{"wave":0,"tune":12,"cutoff":50,"resonance":94,"envmod":15,"decay":91,"accent":24,"sub":0,"drive":35,"tone":55,"volume":56,"extend":0,"octave":0}},{"n":"Lunar Haze","s":{"wave":0,"tune":12,"cutoff":38,"resonance":88,"envmod":30,"decay":91,"accent":34,"sub":0,"drive":45,"tone":39,"volume":63,"extend":0,"octave":0}},{"n":"Chrome Vapor","s":{"wave":1,"tune":12,"cutoff":27,"resonance":82,"envmod":35,"decay":82,"accent":53,"sub":0,"drive":7,"tone":50,"volume":37,"extend":0,"octave":0}},{"n":"Acid Mist","s":{"wave":0,"tune":12,"cutoff":35,"resonance":86,"envmod":60,"decay":20,"accent":58,"sub":0,"drive":40,"tone":47,"volume":61,"extend":0,"octave":0}},{"n":"Resonant Chrome","s":{"wave":0,"tune":12,"cutoff":32,"resonance":84,"envmod":15,"decay":73,"accent":40,"sub":0,"drive":16,"tone":50,"volume":53,"extend":0,"octave":0}}]}];
var ACID_PATTERNS = [
 {
  "n": "Rolling",
  "g": "Classic",
  "p": "C CA C+ C D#S F C A#-A C C+ G - C C+S C+ D#A",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Squelch",
  "g": "Classic",
  "p": "C- C C+AS C+ G - D# CA - C C+ F#S G - C+A C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Acid Rain",
  "g": "Classic",
  "p": "CA C C+S C D#- C G-A C C+ C A#- C+AS C F C D#",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Off-Beat Squelch",
  "g": "Classic",
  "p": "C C+A C D#S F C G-A C - C A#- C+AS C D# FA C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Short Bounce",
  "g": "Classic",
  "p": "C C+ C C D# C C+A C G- C C C+ A#- C D#A C",
  "len": 16,
  "swing": 0,
  "gate": 30
 },
 {
  "n": "Sub Walk",
  "g": "Classic",
  "p": "C - C C+ C - D# C - C G- C C+S C - C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Chicago Jack",
  "g": "Classic",
  "p": "C C+A C C# C C+A C C#S C C+A C C#S C C+ C C#",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Night Shift",
  "g": "Classic",
  "p": "C C C+ CA CS D# - C C C C+ CA D# D#S D#+ D#",
  "len": 16,
  "swing": 0,
  "gate": 60
 },
 {
  "n": "Four Corners",
  "g": "Classic",
  "p": "C C C+ C C CS C+ CA C - C C+ - C C+ GA",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Squelch Talk",
  "g": "Classic",
  "p": "C - C C+ - CS G- C - C C+ C - CA C+ G#",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Box Step",
  "g": "Classic",
  "p": "CA - C - C+ C A#- - CA - C+S C - C+ C -",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Basement Run",
  "g": "Classic",
  "p": "C - - C+S C - F - C - C+ C+A C - F C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Pulse",
  "g": "Techno",
  "p": "C - C+A - C - C D#AS F - C - C+ - G-A -",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Accent Stack",
  "g": "Techno",
  "p": "CA CA CA C - CA CA C+A C CA - CA C+AS CA C CA",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Rave Run",
  "g": "Techno",
  "p": "C C C+A C C C D#AS F C C C+ C G-A C C+A C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Hammer Run",
  "g": "Techno",
  "p": "CA C C+ C CA C C+ C CA C C+S D# CA C C+ C",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Scream Run",
  "g": "Techno",
  "p": "C C C+A C D# C C+ CA C C G-A C+S C C D#A C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Industrial March",
  "g": "Techno",
  "p": "CA - C C CA - C C+ CA - C D#S F - CA C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Pump",
  "g": "Techno",
  "p": "C CA G- C C CA G- C C C+A C C C+ CA C C+",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Drill",
  "g": "Techno",
  "p": "C - C+A C - C+A C - C+A C - C+A C C C+A A#",
  "len": 16,
  "swing": 0,
  "gate": 40
 },
 {
  "n": "Pressure Line",
  "g": "Techno",
  "p": "- CA C+A CA - C C+A C - C C+A C - C C+A C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Machine Walk",
  "g": "Techno",
  "p": "CA C C+ C CA C C+ C A#-A A#- A# A#- A#-A A#- A# A#-",
  "len": 16,
  "swing": 0,
  "gate": 45
 },
 {
  "n": "Peak Line",
  "g": "Techno",
  "p": "C C C C+A C C C C+A C C C C+AS C CA C+A GA",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Steam",
  "g": "Techno",
  "p": "C - C C - C C+ - C - C C - CA C+A FA",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Electro Syncopation",
  "g": "Rolling",
  "p": "CA - - C - - C+A - - C D#A - C - G-A -",
  "len": 16,
  "swing": 0,
  "gate": 35
 },
 {
  "n": "Low Roll",
  "g": "Rolling",
  "p": "C- C- C C- C- C D#- C- C- C- C C- G- C- C C-",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Gallop",
  "g": "Rolling",
  "p": "C C C+S CA C C C+ CA G#- G#- G# G#-A G#- G#- G# G#-A",
  "len": 16,
  "swing": 0,
  "gate": 45
 },
 {
  "n": "Psy Roll",
  "g": "Rolling",
  "p": "C C CS C+ C C C C+A C C C+ C F F F C+",
  "len": 16,
  "swing": 0,
  "gate": 40
 },
 {
  "n": "Triplet Spin",
  "g": "Rolling",
  "p": "C C+ C C CS C+S C C F F+ F F F F+A F F",
  "len": 12,
  "swing": 0,
  "gate": 45
 },
 {
  "n": "Offbeat Roll",
  "g": "Rolling",
  "p": "C C C+ C C C+AS C C C+ C C C+A C C GA C+",
  "len": 16,
  "swing": 0,
  "gate": 45
 },
 {
  "n": "Spinning Top",
  "g": "Rolling",
  "p": "C C CS F C+ CA C F C+S C C F C+ CA C F",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Wheel",
  "g": "Rolling",
  "p": "C C C+ C C CA C+S C C CS C+S C C CA C+A G#",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Minimal",
  "g": "Deep",
  "p": "C - - C A#- - C+A - C - - C D#S F - C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Round Steps",
  "g": "Deep",
  "p": "C - C C+ - C D# - C - C G- - C A#-S C",
  "len": 16,
  "swing": 0,
  "gate": 45
 },
 {
  "n": "Climb From Below",
  "g": "Deep",
  "p": "C - C D#S F - C C+A - C - G-S A#- C - C+",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Dry Ticks",
  "g": "Deep",
  "p": "C - - C - - C+A - C - - C - D#- C -",
  "len": 16,
  "swing": 0,
  "gate": 25
 },
 {
  "n": "Twelve Step Loop",
  "g": "Deep",
  "p": "C C+ C D#S F C G-A C C+S C A#- CA - - - -",
  "len": 12,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Seven Loop",
  "g": "Deep",
  "p": "C C+A D# C GS A#- C - - - - - - - - -",
  "len": 7,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Half Steps",
  "g": "Deep",
  "p": "C - C - C+ - C D# - C - C G- - C -",
  "len": 16,
  "swing": 0,
  "gate": 65
 },
 {
  "n": "Breakdown Crawl",
  "g": "Deep",
  "p": "C - - - C+S C - - D# - - - CS G- - -",
  "len": 16,
  "swing": 0,
  "gate": 80
 },
 {
  "n": "Under The Vocal",
  "g": "Deep",
  "p": "C - C C - C D# - C - C - G- - C -",
  "len": 16,
  "swing": 0,
  "gate": 50
 },
 {
  "n": "Low Tide",
  "g": "Deep",
  "p": "C - - - - - GA - C - - - C - FS G",
  "len": 16,
  "swing": 0,
  "gate": 70
 },
 {
  "n": "Slow Burn",
  "g": "Deep",
  "p": "C - C+ - - - G - CA - C+ - - CS GS C+A",
  "len": 16,
  "swing": 0,
  "gate": 75
 },
 {
  "n": "Midnight Walk",
  "g": "Deep",
  "p": "C - - - CA - G - C - - G - - C+S F",
  "len": 16,
  "swing": 0,
  "gate": 60
 },
 {
  "n": "Space Steps",
  "g": "Deep",
  "p": "C - - - - - G-A - C - - C+ - - C+S F",
  "len": 10,
  "swing": 0,
  "gate": 65
 },
 {
  "n": "Sparse Talk",
  "g": "Deep",
  "p": "C - - - F - - - C - - - FA - C+AS A",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Undertow",
  "g": "Deep",
  "p": "C - - GA - C+ - - C - - G - C+ - -",
  "len": 16,
  "swing": 0,
  "gate": 80
 },
 {
  "n": "Climb",
  "g": "Melodic",
  "p": "C C D# DA F F#A G G#S A# B+ C+A C+ D#+ C+ - C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Long Glides",
  "g": "Melodic",
  "p": "CS D#S G A#S G F D#S C C+S A# GS F D#S C G-S C",
  "len": 16,
  "swing": 0,
  "gate": 85
 },
 {
  "n": "Lead Phrase",
  "g": "Melodic",
  "p": "C D#S G C+A A#- C+S G F D#S C G-A C C+S D# F C",
  "len": 16,
  "swing": 0,
  "gate": 55
 },
 {
  "n": "Rising Phrase",
  "g": "Melodic",
  "p": "C D# C# C - D# C+ C#S C D#AS C# C - D#S C# D#A",
  "len": 16,
  "swing": 0,
  "gate": 65
 },
 {
  "n": "Call And Answer",
  "g": "Melodic",
  "p": "C G D#S C - GAS C+ D# C G D#S C - C+A G C",
  "len": 16,
  "swing": 0,
  "gate": 60
 },
 {
  "n": "Sky Line",
  "g": "Melodic",
  "p": "C C C#S CS D#S CS C# C+ D# - D# - D# - D#A D#+",
  "len": 16,
  "swing": 0,
  "gate": 80
 },
 {
  "n": "Question",
  "g": "Melodic",
  "p": "C A#- CS D# C - C+ C C A#-A C D# G#- D# A#S C+",
  "len": 16,
  "swing": 0,
  "gate": 60
 },
 {
  "n": "Answer",
  "g": "Melodic",
  "p": "C - G - D# - GS C+S C - G CS D# C G C+A",
  "len": 16,
  "swing": 0,
  "gate": 60
 },
 {
  "n": "Long Phrase",
  "g": "Melodic",
  "p": "C - D# - A# - D#S C+S C - D#A - A# A#S D#+S C+",
  "len": 16,
  "swing": 0,
  "gate": 90
 },
 {
  "n": "Warehouse Swing",
  "g": "Swing",
  "p": "C C C+A C C D#S F C C C+ C A#-A C C+S G C",
  "len": 16,
  "swing": 18,
  "gate": 55
 },
 {
  "n": "Dub Swing",
  "g": "Swing",
  "p": "C - C+S C - D# - CA - C - G-S C - A#- C",
  "len": 16,
  "swing": 38,
  "gate": 60
 },
 {
  "n": "Funk Slides",
  "g": "Swing",
  "p": "C - CS D# - C+A C - F - CS D# G- - C+S C",
  "len": 16,
  "swing": 42,
  "gate": 60
 },
 {
  "n": "House Shuffle",
  "g": "Swing",
  "p": "C - C - C+ C G- - C - C - C+S CA G- -",
  "len": 16,
  "swing": 22,
  "gate": 55
 },
 {
  "n": "Garage Skip",
  "g": "Swing",
  "p": "C - - - C+ - F - C - - - C+A C+S FAS C",
  "len": 16,
  "swing": 56,
  "gate": 50
 },
 {
  "n": "Two Step",
  "g": "Swing",
  "p": "C - - C - - G- - C - - CA - - G- -",
  "len": 16,
  "swing": 58,
  "gate": 45
 },
 {
  "n": "Jackin Swing",
  "g": "Swing",
  "p": "- CS C+ CA - C C+ CA C C FS C+A C C+ F CA",
  "len": 16,
  "swing": 30,
  "gate": 55
 },
 {
  "n": "Lazy Groove",
  "g": "Swing",
  "p": "C - - - D#A - - - C - - - D#A - - -",
  "len": 16,
  "swing": 40,
  "gate": 65
 },
 {
  "n": "Bounce Shuffle",
  "g": "Swing",
  "p": "- CA - CA - C+ - C C - C C+ C - C+ F",
  "len": 16,
  "swing": 26,
  "gate": 50
 }
];
//
// STS-ACID pattern generator — acid lines are built, not rolled. Injected into the v8ui before the UI; also
// loaded by the tests.
//
// The way acid lines work: a short cell (one beat, two beats, or three steps rolling against the bar) made of
// the root, its octave and one colour note — sometimes two — repeated stubbornly; the accent sits in the same
// place of the cell every time; one flourish, at the end, turns back to the root. The pitch vocabulary is
// small, the groove comes from where the rests and the accents fall.
//
// So: pick a cell from an idiomatic library (per style), tile it over the 16 steps, maybe move the second half
// to another degree (i → ♭VII…), put a turnaround on the last beat, then choose the colour notes from the
// mode's idiomatic degrees, place periodic accents and a few slides on idiomatic moves (root → octave,
// colour → root). A light score picks among candidates (no ugly leaps, accents and slides in proportion,
// not the same as the previous pattern). mutate() varies a pattern the same way: colours, octaves, accents,
// the turnaround.
//
// Steps use the device's format: { note: 0..12, oct: 0..2 (1 = no shift), acc, slide, gate: 0 | 1 }.
// Cell roles: R root · O root an octave up · L root an octave down · a / b colour notes · A colour up · . rest

var PatternGen = (function () {
  var SCALES = {
    minor: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    harmonic: [0, 2, 3, 5, 7, 8, 11], phrygdom: [0, 1, 4, 5, 7, 8, 10], blues: [0, 3, 5, 6, 7, 10], pentatonic: [0, 3, 5, 7, 10],
    mixolydian: [0, 2, 4, 5, 7, 9, 10], major: [0, 2, 4, 5, 7, 9, 11],
  };
  var SCALE_NAMES = ['auto', 'minor', 'phrygian', 'dorian', 'harmonic', 'phrygdom', 'blues', 'pentatonic', 'mixolydian', 'major'];
  // the colour notes each mode is known for, weighted
  var COLOURS = {
    minor: [[3, 1], [7, 0.9], [10, 0.9], [5, 0.55], [8, 0.35]], phrygian: [[1, 1], [3, 0.85], [7, 0.7], [10, 0.55], [8, 0.4]],
    dorian: [[3, 0.9], [10, 0.9], [7, 0.8], [5, 0.6], [9, 0.6]], harmonic: [[3, 0.9], [7, 0.8], [8, 0.7], [11, 0.8]],
    phrygdom: [[1, 1], [4, 0.9], [7, 0.7], [8, 0.6], [10, 0.4]], blues: [[3, 1], [10, 0.9], [5, 0.8], [6, 0.7], [7, 0.7]],
    pentatonic: [[3, 1], [7, 0.9], [10, 0.9], [5, 0.7]], mixolydian: [[10, 1], [7, 0.9], [4, 0.8], [5, 0.5], [9, 0.4]],
    major: [[7, 1], [4, 0.9], [9, 0.6], [5, 0.5], [2, 0.4], [11, 0.4]],
  };
  // degrees the second half can move to (the bass "changes chord"), per mode
  var SHIFTS = { minor: [10, 8, 5, 3], phrygian: [1, 10, 8, 3], dorian: [10, 5, 3], harmonic: [8, 5, 7], phrygdom: [1, 8, 10], blues: [5, 10, 3], pentatonic: [10, 5, 3], mixolydian: [10, 5], major: [5, 7, 9] };
  // cells, by style: strings of roles, one per step, with a weight
  var CELLS = {
    classic: [
      ['RROR', 1.0], ['R.OR', 1.0], ['RRaO', 0.8], ['R.aO', 0.8], ['RORa', 0.6], ['.ROR', 0.6], ['.R.O', 0.5],
      ['R.RO.RaR', 0.9], ['RRORRaOR', 0.8], ['R..OR.a.', 0.7], ['R.R.ORa.', 0.7], ['RR.ORR.a', 0.7], ['ROR.RaO.', 0.6],
      ['RRO', 0.7], ['R.O', 0.6], ['RaO', 0.5]],
    rolling: [['RRRO', 1.0], ['RROR', 1.0], ['RORR', 0.8], ['RRaO', 0.7], ['ORRa', 0.5], ['RRO', 1.0], ['ROR', 0.8], ['RaO', 0.6], ['RRORRROa', 0.7], ['RORaRORR', 0.6]],
    techno: [['RRRO', 0.9], ['RROR', 0.8], ['R.RO', 0.8], ['.ROR', 0.7], ['RRO', 1.0], ['R.O', 0.8], ['ROR', 0.7], ['RRaR', 0.5], ['R.RR.RO.', 0.6], ['.R.R.O.R', 0.5]],
    deep: [['R...O.a.', 1.0], ['R..R..a.', 0.9], ['R.....O.', 0.6], ['R...a...', 0.8], ['R..O...a', 0.8], ['R.R...a.', 0.7], ['.R..O.a.', 0.6], ['R..a.O..', 0.6],
      ['R..O..a.', 0.8], ['R.....a.', 0.6], ['R...R.a.', 0.7], ['R..a..O.', 0.7], ['R.O...a.', 0.7], ['R..R.a.O', 0.6], ['R.a...R.', 0.5], ['R...O..a', 0.6]],
    melodic: [['RaRbRaOR', 1.0], ['RabR.aOb', 0.9], ['R.a.b.aO', 0.8], ['RaOabRaO', 0.7], ['RRaRbRaO', 0.8], ['R.aOR.bA', 0.6]],
  };
  // what a style does around its cells: chance of an answering second half, colours used, chance of a moving second
// half and of a turnaround,
  // accents (share of cells that get the cell's accent, and every how many cells) and slides per pattern
  var STYLES = {
    classic: { answer: 0.25, colours: [1, 2], shift: 0.3, fill: 0.7, accent: 0.75, accEvery: [1, 2], slides: [1, 2], below: 0.45, maxPcs: 3, scales: ['minor', 'phrygian', 'dorian'] },
    rolling: { answer: 0.2, colours: [1, 2], shift: 0.25, fill: 0.6, accent: 0.8, accEvery: [1, 2], slides: [1, 3], below: 0.35, maxPcs: 3, scales: ['minor', 'phrygian'] },
    techno: { answer: 0.15, colours: [1, 1], shift: 0.15, fill: 0.7, accent: 0.9, accEvery: [1, 1, 2], slides: [0, 1], below: 0.5, maxPcs: 3, scales: ['phrygian', 'minor', 'pentatonic'] },
    deep: { answer: 0.3, colours: [1, 2], shift: 0.4, fill: 0.55, accent: 0.75, accEvery: [1, 1, 2], slides: [1, 3], below: 0.4, maxPcs: 4, scales: ['dorian', 'minor'] },
    melodic: { answer: 0.35, colours: [2, 3], shift: 0.4, fill: 0.6, accent: 0.75, accEvery: [1, 1, 2], slides: [2, 3], below: 0.3, maxPcs: 5, scales: ['minor', 'dorian', 'phrygian'] },
  };
  var STYLE_NAMES = ['classic', 'rolling', 'techno', 'deep', 'melodic'];
  // turnarounds for the last steps
  var FILLS = ['aO', 'Oa', 'ba', 'OaR', 'aaO', 'Ob', 'RaO', 'bAO'];

  var rnd = Math.random;
  function pick(arr) { return arr[Math.floor(rnd() * arr.length)]; }
  function weighted(items, weights) { var t = 0, i; for (i = 0; i < weights.length; i++) t += weights[i]; var r = rnd() * t; for (i = 0; i < items.length; i++) { r -= weights[i]; if (r <= 0) return items[i]; } return items[items.length - 1]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pitchOf(s) { return (s.note | 0) + 12 * ((s.oct | 0) - 1); }
  function rest() { return { note: 0, oct: 1, acc: 0, slide: 0, gate: 0 }; }
  function copy(p) { return p.map(function (s) { return { note: s.note, oct: s.oct, acc: s.acc, slide: s.slide, gate: s.gate }; }); }
  function note(pc, oct) { return { note: pc, oct: oct, acc: 0, slide: 0, gate: 1 }; }
  function chooseColours(cfg, n, avoid) {
    var pool = cfg.colours.filter(function (c) { return avoid.indexOf(c[0]) < 0; }), out = [];
    while (out.length < n && pool.length) { var c = weighted(pool, pool.map(function (q) { return q[1]; })); out.push(c[0]); pool.splice(pool.indexOf(c), 1); }
    return out;
  }
  // ---- one pattern ------------------------------------------------------------------------------------------
  function build(cfg, amt) {
    var st = cfg.st, cells = CELLS[cfg.styleName], cell = weighted(cells, cells.map(function (c) { return c[1]; }))[0], L = cell.length, i;
    var roles = []; for (i = 0; i < 16; i++) roles.push(cell.charAt(i % L));
    // call and response: sometimes the second half answers with another cell of the style
    var answer = null;
    if (rnd() < st.answer) { var others = cells.filter(function (c) { return c[0] !== cell; }); answer = weighted(others, others.map(function (c) { return c[1]; }))[0]; for (i = 8; i < 16; i++) roles[i] = answer.charAt((i - 8) % answer.length); }
    // density: thin out weak onsets or fill weak rests (each cell's first step stays)
    for (i = 1; i < 16; i++) {
      var weak = i % 2 === 1 || i % 4 === 2;
      if (amt.density < 1 && roles[i] !== '.' && i % L !== 0 && weak && rnd() < (1 - amt.density) * 0.7) roles[i] = '.';
      else if (amt.density > 1 && roles[i] === '.' && rnd() < (amt.density - 1) * 0.9) roles[i] = rnd() < 0.7 ? 'R' : 'O';
    }
    // octaves: more or fewer jumps
    for (i = 1; i < 16; i++) { if (roles[i] === 'R' && rnd() < (amt.octave - 1) * 0.35) roles[i] = 'O'; else if (roles[i] === 'O' && rnd() < (1 - amt.octave) * 0.8) roles[i] = 'R'; }
    // turnaround on the last steps
    var fill = '';
    if (rnd() < st.fill) { fill = pick(FILLS); for (var f = 0; f < fill.length; f++) roles[16 - fill.length + f] = fill.charAt(f); }
    // colours, where they sit (a fifth or more above the root often sits below it), and the second-half move
    var nCol = st.colours[0] + Math.floor(rnd() * (st.colours[1] - st.colours[0] + 1));
    var cols = chooseColours(cfg, Math.max(nCol, roles.join('').indexOf('b') >= 0 ? 2 : 1), []);
    if (cols.length < 2) cols.push(cols[0]);
    var colOct = cols.map(function (c) { return c >= 7 && rnd() < st.below ? 0 : 1; });
    var shifts = (SHIFTS[cfg.scaleName] || [10]).filter(function (d) { return cfg.scale.indexOf(d) >= 0; }), shift = shifts.length && rnd() < st.shift ? pick(shifts) : 0, shiftFrom = shift ? (rnd() < 0.6 ? 8 : 12) : 16;
    var p = [];
    for (i = 0; i < 16; i++) {
      var r = roles[i], base = i >= shiftFrom && i < 16 - fill.length ? shift : 0;
      if (r === '.') { p.push(rest()); continue; }
      if (r === 'R' || r === 'O' || r === 'L') {
        var oc = r === 'O' ? 2 : r === 'L' ? 0 : 1;
        if (base >= 7) oc = Math.max(0, oc - 1);      // a moved root high in the scale sits an octave lower (its octave too)
        p.push(note(base, oc));
      } else {
        var ci = r === 'b' ? 1 : 0, cpc = cols[ci], co = colOct[ci] + (r === 'A' ? 1 : 0);
        if (base) { cpc = (cpc + base) % 12; if (cfg.scale.indexOf(cpc) < 0) cpc = base; }   // the same shape on the new degree, in the mode
        p.push(note(cpc, clamp(co, 0, 2)));
      }
    }
    if (p[0].gate) p[0] = note(0, p[0].oct === 0 ? 0 : 1);
    // accents: the same position of the cell, every cell (or every other), plus one in the turnaround
    var onsets = []; for (i = 0; i < L; i++) if (cell.charAt(i) !== '.') onsets.push(i);
    var accPos = weighted(onsets, onsets.map(function (k) { return (k % 2 ? 1.5 : 0.6) * (cell.charAt(k) === 'O' ? 1.8 : 1) * (cell.charAt(k) === 'a' ? 1.3 : 1); }));
    var every = pick(st.accEvery), share = clamp(st.accent * amt.accent, 0, 1);
    for (var c0 = 0, n0 = 0; c0 < 16; c0 += L, n0++) { var at = c0 + accPos; if (at < 16 && p[at].gate && n0 % every === every - 1 && rnd() < share) p[at].acc = 1; }
    if (fill && rnd() < 0.5 * amt.accent) { var fi = 16 - fill.length + Math.floor(rnd() * fill.length); if (p[fi].gate) p[fi].acc = 1; }
    if (amt.accent > 1.3) for (i = 0; i < 16; i++) if (p[i].gate && !p[i].acc && i % 2 && rnd() < (amt.accent - 1.3) * 0.9) p[i].acc = 1;
    // slides: idiomatic moves only — root up to its octave, a colour back to the root, into the turnaround
    var want = Math.round((st.slides[0] + rnd() * (st.slides[1] - st.slides[0])) * amt.slide), cand = [];
    for (i = 0; i < 15; i++) {
      var a0 = p[i], b0 = p[i + 1]; if (!a0.gate || !b0.gate) continue;
      var d = pitchOf(b0) - pitchOf(a0), w = d === 12 ? 2 : d === -12 ? 1 : (a0.note !== 0 && b0.note === 0) ? 1.6 : (Math.abs(d) > 0 && Math.abs(d) <= 3) ? 1.2 : d === 0 ? 0 : 0.5;
      if (i >= 16 - fill.length - 1) w *= 1.5;
      if (w > 0) cand.push([i, w]);
    }
    for (var k = 0; k < want && cand.length; k++) { var cc = weighted(cand, cand.map(function (q) { return q[1]; })); p[cc[0]].slide = 1; cand.splice(cand.indexOf(cc), 1); }
    return { p: p, cell: answer ? cell + '|' + answer : cell, cols: cols, shift: shift };
  }
  // ---- judging ---------------------------------------------------------------------------------------------
  function similarity(a, b) {
    if (!b) return 0; var same = 0;
    for (var i = 0; i < a.length; i++) { var x = a[i], y = b[i]; if (!x.gate && !y.gate) same++; else if (x.gate && y.gate) same += pitchOf(x) === pitchOf(y) ? 1 : 0.4; }
    return same / a.length;
  }
  function score(p, st, prev) {
    var sc = 0, notes = [], pcs = {}, pitches = {}, accs = 0, slides = 0, n = 0, i;
    for (i = 0; i < 16; i++) { var s = p[i]; if (!s.gate) continue; n++; notes.push(pitchOf(s)); pcs[((s.note % 12) + 12) % 12] = 1; pitches[pitchOf(s)] = 1; accs += s.acc ? 1 : 0; slides += s.slide ? 1 : 0; }
    var distinct = Object.keys(pcs).length, nPitch = Object.keys(pitches).length;
    if (nPitch < 2) sc -= 3;                                      // one pitch only: a drum, not a line
    var colours = 0; for (i = 0; i < 16; i++) if (p[i].gate && p[i].note !== 0) colours++;
    if (!colours) sc -= st.colours[1] > 1 ? 1.5 : 0.4;          // a line wants at least one colour note
    if (distinct > st.maxPcs) sc -= 1.5 * (distinct - st.maxPcs);
    for (i = 1; i < notes.length; i++) { var d = Math.abs(notes[i] - notes[i - 1]); if (d > 12) sc -= 1.5; else if (d > 7 && d !== 12) sc -= 0.4; }
    if (n < 3) sc -= 3;
    if (accs > 6) sc -= accs - 6; if (accs === 0 && st.accent > 0.6) sc -= 0.5;
    if (slides > 4) sc -= slides - 4;
    if (!p[0].gate && !p[1].gate) sc -= 1;
    if (prev && similarity(p, prev) > 0.75) sc -= 3;
    return sc + rnd() * 0.8;
  }
  /** Live's own scale (semitones over the root, sorted, the root included), or null when there is none to use */
  function ownScale(list) {
    if (!list || !list.length) return null;
    var ivs = [0]; list.forEach(function (iv) { var q = (((iv | 0) % 12) + 12) % 12; if (ivs.indexOf(q) < 0) ivs.push(q); });
    return ivs.length > 1 ? ivs.sort(function (a, b) { return a - b; }) : null;
  }
  function settings(o) {
    o = o || {};
    var styleName = STYLE_NAMES[o.style | 0] || 'classic', st = STYLES[styleName];
    var scaleName = SCALE_NAMES[o.scale | 0] || 'auto', ivs = scaleName === 'auto' ? ownScale(o.scaleIvs) : null;   // AUTO with Live's Scale on: its own notes
    if (scaleName === 'auto') scaleName = o.scaleName && SCALES[o.scaleName] ? o.scaleName : ivs ? (ivs.indexOf(4) >= 0 && ivs.indexOf(3) < 0 ? 'major' : 'minor') : pick(st.scales);
    // the colours: the mode's own, and with Live's scale all its notes (those the mode isn't known for, lightly)
    var known = COLOURS[scaleName], colours = !ivs ? known : ivs.filter(function (iv) { return iv; }).map(function (iv) { var c = known.filter(function (q) { return q[0] === iv; })[0]; return [iv, c ? c[1] : 0.4]; });
    var amt = { density: 0.4 + 1.2 * (o.density === undefined ? 0.5 : o.density), accent: 2 * (o.accents === undefined ? 0.5 : o.accents), slide: 2 * (o.slides === undefined ? 0.5 : o.slides), octave: 2 * (o.octaves === undefined ? 0.5 : o.octaves) };
    return { st: st, styleName: styleName, scale: ivs || SCALES[scaleName], scaleName: scaleName, colours: colours, amt: amt };
  }
  // keys: degrees (root = 0) ↔ the device's notes; roots from G up sit below C so the line stays in register
  function base(root) { root = ((root | 0) % 12 + 12) % 12; return root >= 7 ? root - 12 : root; }
  function place(p, root) {
    var b = base(root);
    return p.map(function (s) {
      if (!s.gate) return rest();
      var a = b + pitchOf(s), idx = Math.floor(a / 12) + 1; while (idx < 0) { a += 12; idx++; } while (idx > 2) { a -= 12; idx--; }
      return { note: a - 12 * (idx - 1), oct: idx, acc: s.acc, slide: s.slide, gate: 1 };
    });
  }
  function unplace(p, root) {
    var b = base(root);
    return p.map(function (s) {
      if (!s.gate) return rest();
      var a = pitchOf(s) - b, idx = Math.floor(a / 12) + 1, n = a - 12 * (idx - 1); idx = clamp(idx, 0, 2);
      return { note: n, oct: idx, acc: s.acc, slide: s.slide, gate: 1 };
    });
  }
  /** a new 16-step pattern. options: { style 0..4, scale 0..9 (0 = auto), scaleIvs (auto: Live's own scale), root 0..11, density, accents, slides, octaves (0..1, 0.5 = the style's own), prev } */
  function generate(o) {
    var cfg = settings(o), root = o && o.root, prev = o && o.prev ? unplace(o.prev, root) : null, best = null;
    for (var k = 0; k < 24; k++) { var b = build(cfg, cfg.amt), s = score(b.p, cfg.st, prev); if (!best || s > best.s) best = { b: b, s: s }; }
    return { steps: place(best.b.p, root), scale: cfg.scaleName, score: best.s, cell: best.b.cell };
  }
  /** vary a pattern a little, the idiomatic way: a colour note, an octave, an accent, the turnaround, a slide */
  function mutate(abs, o) {
    var cfg = settings(o), root = o && o.root, p = unplace(abs, root), best = null;
    var present = []; p.forEach(function (s) { if (s.gate && s.note !== 0 && present.indexOf(s.note) < 0) present.push(s.note); });
    for (var k = 0; k < 24; k++) {
      var v = copy(p), edits = 1 + Math.floor(rnd() * 2);
      for (var e = 0; e < edits; e++) {
        var r = rnd(), i;
        if (r < 0.3 && present.length) {          // one colour becomes another in one half (the line keeps its shape)
          var from = pick(present), to = chooseColours(cfg, 1, present.concat([0]))[0], h0 = rnd() < 0.5 ? 0 : 8;
          if (to !== undefined) for (var q0 = h0; q0 < h0 + 8; q0++) if (v[q0].gate && v[q0].note === from) v[q0].note = to;
        } else if (r < 0.5) {                      // a root jumps an octave (or comes back)
          var roots = []; v.forEach(function (s, q) { if (s.gate && s.note === 0 && q) roots.push(q); });
          if (roots.length) { i = pick(roots); v[i].oct = v[i].oct === 2 ? 1 : 2; }
        } else if (r < 0.68) {                     // the accent moves one step inside its beat
          var accs = []; v.forEach(function (s, q) { if (s.acc) accs.push(q); });
          if (accs.length) { i = pick(accs); var j = i + (rnd() < 0.5 ? -1 : 1); if (j >= 0 && j < 16 && v[j].gate && Math.floor(j / 4) === Math.floor(i / 4)) { v[i].acc = 0; v[j].acc = 1; } }
          else { i = 1 + 2 * Math.floor(rnd() * 7); if (v[i].gate) v[i].acc = 1; }
        } else if (r < 0.85) {                     // a new turnaround
          var fl = pick(FILLS), cols = present.length ? present : chooseColours(cfg, 2, []);
          for (var f = 0; f < fl.length; f++) { var ch = fl.charAt(f), q = 16 - fl.length + f; v[q] = ch === 'O' ? note(0, 2) : ch === 'R' ? note(0, 1) : note(cols[ch === 'b' && cols.length > 1 ? 1 : 0], ch === 'A' ? 2 : 1); }
        } else {                                    // the slides move to other idiomatic places
          v.forEach(function (s) { s.slide = 0; });
          for (i = 0; i < 15; i++) if (v[i].gate && v[i + 1].gate && (pitchOf(v[i + 1]) - pitchOf(v[i]) === 12 || (v[i].note && !v[i + 1].note)) && rnd() < 0.35) v[i].slide = 1;
        }
      }
      var same = 0; for (var z = 0; z < 16; z++) if (JSON.stringify(v[z]) === JSON.stringify(p[z])) same++;
      if (same < 10 || same > 15) continue;            // a variation: most of the steps stay exactly as they were
      var sim = similarity(v, p), sc = score(v, cfg.st, null) - Math.abs(same - 13) * 0.6;
      if (!best || sc > best.s) best = { p: v, s: sc };
    }
    return place(best ? best.p : p, root);
  }
  return { generate: generate, mutate: mutate, score: score, similarity: similarity, STYLES: STYLES, STYLE_NAMES: STYLE_NAMES, SCALE_NAMES: SCALE_NAMES, SCALES: SCALES, CELLS: CELLS, place: place, unplace: unplace };
})();

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// Acid — the whole device face + brain (one embedded v8ui). Injected by the build: A (layout), SYNTH, SWITCHES,
// STEP, DEFAULT_PATTERN. The Live parameters stay as hidden live.* objects (automation, macros, Push, the set);
// this script draws every control, edits the parameters through them, forwards them to gen~ (scaled), keeps
// the 16-step pattern in the shared buffer, plays MIDI (note stack → triggers with slide / accent; with the
// sequencer on, a held key transposes it) and animates the display from the engine's meter buffer.
//
// Messages in:  bufnames <pattern> <meter> · midinote <pitch> <velocity> · savename <name…> · loadbank <path> ·
//               exportbank <path>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 name | open | export (the dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// ==== brain ==============================================================================================
var NS = A.STEPS, steps = [], vals = {}, spec = {}, buf = { pat: null, meter: null }, listeners = [], held = [], kt = 0, cur = -1, patDirty = true;
for (var i0 = 0; i0 < NS; i0++) { var s0 = {}; STEP.forEach(function (p) { s0[p.k] = DEFAULT_PATTERN[i0][p.k]; }); steps.push(s0); }
SYNTH.concat(SWITCHES).forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });

function bufnames(p, m) {
  buf.pat = new Buffer(p); buf.meter = new Buffer(m);
  outlet(0, 'pat', p); outlet(0, 'meter', m);
  attach(); patDirty = true; writePattern();
  SYNTH.concat(SWITCHES).forEach(function (q) { forward(q); });
  if (!userLoaded) { userLoaded = true; loadUserBank(); }
  snapshot = stateKey(); presetName = snapshot === presetKey(banks[0].presets[0]) ? 'Init' : HOST === 'plugin' ? 'Project' : 'Live Set';
  mgraphics.redraw();
}
function sname(i, k) { return 's' + (i + 1) + '_' + k; }
function attach() {
  if (listeners.length) return;
  SYNTH.concat(SWITCHES).forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (p.k === 'seqon' && was !== v) resetNotes(); dirty = true; }); });
  for (var i = 0; i < NS; i++) STEP.forEach(function (p) { var idx = i; listen(sname(i, p.k), function (v) { steps[idx][p.k] = v; patDirty = true; writePattern(); dirty = true; }); });
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { var v = vals[p.k]; outlet(0, p.gen, p.scale ? v * p.scale : v); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { vals[k] = v; forward(p); }
  dirty = true;
}
function setStep(i, k, v) { var obj = PATCHER ? PATCHER.getnamed(sname(i, k)) : null; if (obj) obj.message('int', Math.round(v)); else { steps[i][k] = v; patDirty = true; writePattern(); } dirty = true; }
function writePattern() {
  if (!buf.pat || !patDirty) return;
  var v = [];
  for (var i = 0; i < NS; i++) { var s = steps[i]; v.push(s.note | 0, (s.oct | 0) - 1, s.acc > 0.5 ? 1 : 0, s.slide > 0.5 ? 1 : 0, s.gate > 0.5 ? 1 : 0); }
  buf.pat.poke(1, 0, v); patDirty = false;
}

// ---- MIDI: the note stack of a mono bass line ---------------------------------------------------------
// With the sequencer on, a key transposes the pattern only while it is held (C3 = as written); switching
// between the sequencer and MIDI play forgets held notes, so nothing stays transposed or gated.
function resetNotes() { held = []; outlet(0, 'transpose', 0); outlet(0, 'kg', 0); }
function midinote(n, v) {
  if (v > 0) {
    var legato = held.length > 0; held.push(n);
    if (vals.seqon > 0.5) { outlet(0, 'transpose', n - 60); return; }
    outlet(0, 'kn', n); outlet(0, 'ka', v / 127 > 0.85 ? 1 : 0); outlet(0, 'ks', legato ? 1 : 0); outlet(0, 'kt', ++kt); outlet(0, 'kg', 1);
  } else {
    var i = held.indexOf(n); if (i >= 0) held.splice(i, 1);
    if (vals.seqon > 0.5) { outlet(0, 'transpose', held.length ? held[held.length - 1] - 60 : 0); return; }
    if (held.length) { outlet(0, 'kn', held[held.length - 1]); outlet(0, 'ka', 0); outlet(0, 'ks', 1); outlet(0, 'kt', ++kt); }
    else outlet(0, 'kg', 0);
  }
}

// ---- patterns ---------------------------------------------------------------------------------------
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
function parse(str) {
  return str.split(' ').map(function (t) {
    if (t === '-') return { note: 0, oct: 1, acc: 0, slide: 0, gate: 0 };
    var m = /^([A-G]#?)([+-]?)(A?)(S?)$/.exec(t);
    return { note: NAMES.indexOf(m[1]), oct: m[2] === '+' ? 2 : m[2] === '-' ? 0 : 1, acc: m[3] ? 1 : 0, slide: m[4] ? 1 : 0, gate: 1 };
  });
}
// the sequencer's own patterns (injected by the build as ACID_PATTERNS): independent from the
// sound presets — a pattern carries the steps, the length, the swing and the gate, and never shares a name with a sound
var PATTERNS = typeof ACID_PATTERNS !== 'undefined' ? ACID_PATTERNS : [{ n: 'Rolling', g: 'Classic', p: 'C CA C+ C D#S F C A#-A C C+ G - C C+S C+ D#A', len: 16, swing: 0, gate: 55 }];
// the pattern groups, as the browser shows them (same shape as the sound banks: { name, presets: [{ n, i }] })
var PAT_GROUPS = []; PATTERNS.forEach(function (e, i) { var grp = null; PAT_GROUPS.forEach(function (q) { if (q.name === e.g) grp = q; }); if (!grp) { grp = { name: e.g, presets: [], patterns: true }; PAT_GROUPS.push(grp); } grp.presets.push({ n: e.n, i: i }); });
var patIdx = 0, patName = PATTERNS[0].n;
function loadPattern(list) { for (var i = 0; i < NS; i++) STEP.forEach(function (p) { setStep(i, p.k, list[i][p.k]); }); }
// pattern history (UNDO) and the generator
var history = [], gen = { open: false, style: 0, scale: 0, root: HOST === 'plugin' ? 0 : -1, density: 0.5, accents: 0.5, slides: 0.5, octaves: 0.5, info: '', ivs: null, lastRoot: 0 };   // root −1 = follow Live
function snap() { return steps.map(function (s) { return { note: s.note | 0, oct: s.oct | 0, acc: s.acc > 0.5 ? 1 : 0, slide: s.slide > 0.5 ? 1 : 0, gate: s.gate > 0.5 ? 1 : 0 }; }); }
function pushHistory() { history.push({ steps: snap(), name: patName }); if (history.length > 32) history.shift(); }
function undo() { var h = history.pop(); if (!h) { say('Nothing to undo'); return; } loadPattern(h.steps); patName = h.name; }
var GEN_STYLES = ['CLASSIC', 'ROLLING', 'TECHNO', 'DEEP', 'MELODIC'], GEN_SCALES = ['AUTO', 'MINOR', 'PHRYGIAN', 'DORIAN', 'HARM MINOR', 'PHRYG DOM', 'BLUES', 'PENTATONIC', 'MIXOLYDIAN', 'MAJOR'];
var MODE_NAMES = { minor: 'minor', phrygian: 'phrygian', dorian: 'dorian', harmonic: 'harm. minor', phrygdom: 'phryg. dom.', blues: 'blues', pentatonic: 'pentatonic', mixolydian: 'mixolydian', major: 'major' };
// KEY = LIVE: the root and scale of the Live set (Live 12, when its Scale is on); otherwise C and the style's modes
var LIVE_SCALES = { 'Major': 'major', 'Minor': 'minor', 'Dorian': 'dorian', 'Mixolydian': 'mixolydian', 'Lydian': 'major', 'Phrygian': 'phrygian', 'Locrian': 'phrygian',
  'Harmonic Minor': 'harmonic', 'Melodic Minor': 'dorian', 'Minor Pentatonic': 'pentatonic', 'Major Pentatonic': 'major', 'Minor Blues': 'blues', 'Phrygian Dominant': 'phrygdom' };
function liveKey() {
  try { var s = new LiveAPI('live_set'); if (!(+s.get('scale_mode')[0])) return null; var n = '' + s.get('scale_name')[0], ivs = null;
    try { ivs = [].concat(s.get('scale_intervals')).map(Number).filter(function (x) { return x === x && x >= 0 && x < 12; }); } catch (e2) { ivs = null; }
    return { root: ((+s.get('root_note')[0]) % 12 + 12) % 12, scale: LIVE_SCALES[n] || 'minor', ivs: ivs && ivs.length > 1 ? ivs : null, name: n }; }
  catch (e) { return null; }
}
/** generator options; for a new line the mode is chosen afresh (AUTO) unless Live's key fixes it, MUTATE keeps the last one */
function genOptions(forMutate) {
  var k = gen.root < 0 && !forMutate ? liveKey() : null, root = forMutate ? gen.lastRoot : gen.root < 0 ? (k ? k.root : 0) : gen.root;
  return { style: gen.style, scale: gen.scale, root: root, scaleName: forMutate ? gen.info : (k && gen.scale === 0 ? k.scale : null), scaleIvs: forMutate ? gen.ivs : (k && gen.scale === 0 ? k.ivs : null), live: k, density: gen.density, accents: gen.accents, slides: gen.slides, octaves: gen.octaves, prev: snap() };
}
function generateNow() {
  genFlash = 1; diceTurn += Math.PI / 2 + (Math.random() - 0.5) * 0.6;
  pushHistory(); var o = genOptions(false), r = PatternGen.generate(o); loadPattern(r.steps);
  gen.info = r.scale; gen.ivs = o.scaleIvs; gen.lastRoot = o.root;
  patName = GEN_STYLES[gen.style].charAt(0) + GEN_STYLES[gen.style].slice(1).toLowerCase() + ' · ' + NAMES[o.root] + ' ' + (o.scaleIvs ? o.live.name.toLowerCase() : MODE_NAMES[r.scale]);
  if (gen.root < 0 && !o.live && !gen.warned) { gen.warned = true; say('Live Scale is off — key C'); }
}
function mutateNow() { pushHistory(); loadPattern(PatternGen.mutate(snap(), genOptions(true))); if (patName.indexOf('~') < 0) patName = patName + ' ~'; }
function randomize() {
  var scale = [0, 3, 5, 7, 10, 12], list = [];
  for (var i = 0; i < NS; i++) list.push({ note: scale[Math.floor(Math.random() * scale.length)], oct: Math.random() < 0.2 ? (Math.random() < 0.5 ? 2 : 0) : 1, acc: Math.random() < 0.25 ? 1 : 0, slide: Math.random() < 0.2 ? 1 : 0, gate: Math.random() < 0.82 ? 1 : 0 });
  loadPattern(list); patName = 'Random';
}
function shift(d) { pushHistory(); var list = []; for (var i = 0; i < NS; i++) { var s = steps[(i - d + NS) % NS], c = {}; STEP.forEach(function (p) { c[p.k] = s[p.k]; }); list.push(c); } loadPattern(list); }
function clearPattern() { pushHistory(); loadPattern(parse('C - - - C - - - C - - - C - - -')); patName = 'Empty'; }
function choosePattern(d) { applyPattern((patIdx + d + PATTERNS.length) % PATTERNS.length); }
/** load a library pattern: the steps, the length, the swing and the gate — never the sound */
function applyPattern(i) {
  var e = PATTERNS[i]; if (!e) return;
  pushHistory(); patIdx = i; patName = e.n; loadPattern(parse(e.p));
  setVal('seqlen', e.len || 16); setVal('swing', e.swing || 0); setVal('gatelen', e.gate || 55); dirty = true;
}
/** what the browser lists: the sound banks, or the pattern groups */
function browseList() { return browse && browse.pat ? PAT_GROUPS : banks; }
function patternGroupOf(i) { for (var gi = 0; gi < PAT_GROUPS.length; gi++) for (var k = 0; k < PAT_GROUPS[gi].presets.length; k++) if (PAT_GROUPS[gi].presets[k].i === i) return [gi, k]; return [0, 0]; }

// ==== presets ============================================================================================
// Banks: the factory ones (built in), User (saved automatically next to the device as a .json file) and any
// bank loaded from a file. The same browser lists the sequencer's patterns (browse.pat), by group. A preset is a SOUND only: loading one never touches the sequencer (its pattern, length,
// swing, gate or the pattern's name). Patterns are a separate thing with their own browser and names.
var SOUND_KEYS = Object.keys(FACTORY[0].presets[0].s);
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets, factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '';
var browse = null, status = { text: '', a: 0 };
function token(s) {
  if (s.gate < 0.5) return '-';
  return NAMES[(s.note | 0) % 12] + ((s.oct | 0) === 2 ? '+' : (s.oct | 0) === 0 ? '-' : '') + (s.acc > 0.5 ? 'A' : '') + (s.slide > 0.5 ? 'S' : '');
}
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  return { n: name, s: snd };
}
function presetKey(pr) { return SOUND_KEYS.map(function (q) { return Math.round(pr.s[q] * 10); }).join(','); }
function stateKey() { return presetKey(capture('')); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
/** the current sound's place among all the sounds (factory banks, then User and imported banks), and their count */
function presetPlace() { var at = 0, tot = 0; banks.forEach(function (b, bi) { if (bi < curBank) at += b.presets.length; tot += b.presets.length; }); return [at + curPreset + 1, tot]; }
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { status.text = t; status.a = 1; dirty = true; }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); var o = JSON.parse(d.stringify()); return o; }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + 'STS-ACID User Bank.json' : ''; }
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) { var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined ? +p.s[k] : FACTORY[0].presets[0].s[k]; }); return { n: '' + (p.n || 'Preset'), s: snd }; }   // a sound only (older bank files' patterns are ignored)
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('No folder for the User bank — use EXPORT'); return false; }
  try { writeJson(path, { format: 'sts-acid-bank', version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('Could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('Not a STS-ACID bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path };
    var at = -1; banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('Loaded bank ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('Could not read that file'); }
}
// dialog answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('Saved to User: ' + name);
  if (browse) browse.bank = ub;
}
function loadbank(path) { importBank('' + path, false); }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: 'sts-acid-bank', version: 1, name: b.name, presets: b.presets }); say('Exported ' + b.name); } catch (e) { say('Could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('Only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('Deleted ' + n);
}

// ==== help: Live's Info View text for what is under the mouse, and the About screen =========================
var INFO = {
  cutoff: ['Cutoff', 'Base frequency of the diode-ladder filter. The envelope and accents open it from here.'],
  resonance: ['Resonance', 'Filter emphasis — the squelch. Calibrated to the same strength at every cutoff.'],
  envmod: ['Env Mod', 'How far each note\'s envelope sweeps the filter up.'],
  decay: ['Decay', 'Length of the filter envelope (accented notes always use the shortest).'],
  accent: ['Accent', 'Extra level and filter sweep on accented steps; consecutive accents climb higher.'],
  tune: ['Tune', 'Fine and coarse pitch, ±12 semitones.'], sub: ['Sub', 'A sine at the note\'s own pitch, after the filter: weight under the line without mud.'],
  drive: ['Drive', 'Asymmetric saturation after the filter.'], tone: ['Tone', 'Brightness of the drive stage.'],
  volume: ['Volume', 'Output level.'], swing: ['Swing', 'Delays every second 16th.'], gatelen: ['Gate Length', 'How long each step holds before it releases (slides tie over).'],
  wave: ['Waveform', 'Saw or square oscillator.'], octave: ['Octave', 'Drops the whole instrument by one or two octaves.'],
  extend: ['Extend', 'Extends the cutoff range one octave lower.'], seqon: ['Sequencer', 'On: the 16-step pattern plays (a held key transposes it). Off: play from MIDI; legato notes slide.'],
  sync: ['Sync', 'Live: follow Live\'s transport, sample accurate. Free: run at the BPM field.'], bpm: ['Free Tempo', 'Tempo when Sync is Free. Drag up/down.'], seqlen: ['Steps', 'Pattern length, 1–16. Odd lengths drift against the bar.'],
};
var ABOUT_INFO = ['STS-ACID', 'Drag knobs (Shift = fine, double-click = reset). Draw notes in the NOTE lane; click or drag the rows. GENERATE writes a new line; SEND TO SLOT puts it in the selected clip slot (again = the next one).'];
var lastInfo = '';
function setInfo(id) {
  var k = !id ? '' : id.indexOf('k:') === 0 ? id.slice(2) : id.indexOf('sw:') === 0 || id.indexOf('f:') === 0 ? id.split(':')[1] : '';
  var t = INFO[k] || (id && id.indexOf('note:') === 0 ? ['Note', 'Click or drag to draw the melody. Double-click a step to make it a rest.'] : id && id.indexOf('cell:') === 0 ? ['Step', 'OCT cycles 0 → +1 → −1; ACC accent; SLIDE ties into the next step; GATE on/off. Drag to paint.'] : id && id.indexOf('g:') === 0 ? ['Pattern Generator', 'Builds a line in the chosen style and key (KEY LIVE follows the Live set\'s scale): a short cell of root, octave and colour notes, repeated, with fixed accents and a turnaround. MUTATE varies it; UNDO goes back.'] : id && id.indexOf('p:') === 0 ? ['Presets', '‹ › step through presets; the name opens the browser; the disk saves to the User bank.'] : ABOUT_INFO);
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}
var about = false;
// ==== MIDI out: the pattern as MIDI notes, written into a clip slot — the one selected on any MIDI track, or this
// track (Max for Live cannot drag data out of a device, so the slot you click is the target) ====
// pitch: the pattern as written (C2 = 48 is the root of octave 0; the OCT switch is left out, it applies on
// playback); accents velocity 127, others 100; slides overlap into the next note (legato = slide); swing and
// gate length as the sequencer plays them
function patternNotes() {
  var len = Math.max(1, Math.min(16, Math.round(vals.seqlen))), sw = vals.swing / 100, gl = vals.gatelen / 100, out = [], q = 0.25;
  var startOf = function (i) { return i * q + (i % 2 ? sw * 0.33 * q : 0); };
  for (var i = 0; i < len; i++) {
    var s = steps[i]; if (s.gate < 0.5) continue;
    var st = startOf(i), dur = gl * q, j = i + 1;
    if (s.slide > 0.5 && steps[j % len].gate > 0.5) dur = (j < len ? startOf(j) : len * q) - st + 0.03;   // overlap into the next note = slide
    out.push({ pitch: 48 + (s.note | 0) + 12 * ((s.oct | 0) - 1), start_time: Math.round(st * 10000) / 10000, duration: Math.round(Math.max(0.03, dur) * 10000) / 10000, velocity: s.acc > 0.5 ? 127 : 100, mute: 0 });
  }
  return { notes: out, beats: len * q };
}
/** write the notes into a clip slot (path): a new clip if it is empty, its notes replaced if it holds one */
function fillSlot(path, notes) {
  var slot = new LiveAPI(path), clip;
  if (+slot.get('has_clip')[0]) {
    clip = new LiveAPI(path + ' clip');
    try { clip.call('remove_notes_extended', 0, 128, 0, 1024); } catch (e) { clip.call('remove_notes', 0, 0, 1024, 128); }
    try { clip.set('loop_end', Math.max(1, notes.beats)); } catch (e) { }
  } else { slot.call('create_clip', Math.max(1, notes.beats)); clip = new LiveAPI(path + ' clip'); }
  try { clip.call('add_new_notes', { notes: notes.notes }); }
  catch (e) { clip.call('set_notes'); clip.call('notes', notes.notes.length); notes.notes.forEach(function (o) { clip.call('note', o.pitch, o.start_time.toFixed(4), o.duration.toFixed(4), o.velocity, 0); }); clip.call('done'); }
  clip.set('name', 'STS-ACID · ' + patName);
}
/** SEND TO SLOT: into the clip slot selected in Session View (any MIDI track) — or, with none, this track from the
 * selected scene — the first empty slot from there down (a clip already there is kept), then the selection moves
 * to the slot below, so pressing again (after GENERATE / MUTATE) fills the next one */
function sendMidi() {
  try {
    var trackPath = 'this_device canonical_parent', start = 0;
    var hs = new LiveAPI('live_set view highlighted_clip_slot'), hp = '' + hs.unquotedpath, m = /^live_set tracks (\d+) clip_slots (\d+)$/.exec(hp);
    if (m && +hs.id !== 0 && +new LiveAPI('live_set tracks ' + m[1]).get('has_midi_input')[0]) { trackPath = 'live_set tracks ' + m[1]; start = +m[2]; }
    else { try { var sel = new LiveAPI('live_set view selected_scene'), sm = /scenes (\d+)/.exec('' + sel.unquotedpath); if (sm) start = +sm[1]; } catch (e) { } }
    var n = new LiveAPI(trackPath).getcount('clip_slots');
    for (var idx = start; idx < n; idx++) {
      var path = trackPath + ' clip_slots ' + idx;
      if (+new LiveAPI(path).get('has_clip')[0]) continue;
      fillSlot(path, patternNotes());
      if (idx + 1 < n) { try { new LiveAPI('live_set view').set('highlighted_clip_slot', 'id', new LiveAPI(trackPath + ' clip_slots ' + (idx + 1)).id); } catch (e) { } }
      var tn = /tracks (\d+)/.exec(trackPath); say('Sent to slot ' + (idx + 1) + (tn ? ' of track ' + (+tn[1] + 1) : '') + ' · press again for the next');
      return;
    }
    say('No empty slot below — add scenes or pick another slot');
  } catch (e) { say('Could not write a clip here'); }
}


function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.04, 0.045, 0.05], 1], [1, [0.025, 0.028, 0.032], 1]]); g.fill();
  stsMark(x + 28, y + 21, 28, 0); markFill(x + 28, y + 21, 28); g.fill();
  var w1 = text('STS', x + 50, y + 27, F_LIGHT, 16, INK, 0.95, 0, 1.2);
  rr(x + 52 + w1, y + 19.8, 6, 2.4, 1.2); rgba(LIME, 0.9); g.fill();
  var lg = g.pattern_create_linear(x + 61 + w1, 0, x + 111 + w1, 0); lg.add_color_stop_rgba(0, LIME[0], LIME[1], LIME[2], 1); lg.add_color_stop_rgba(1, 0.45, 1, 0.8, 1);
  g.set_source(lg); text('ACID', x + 60 + w1, y + 27, F_BOLD, 16, null, 1, 0, 1.4);
  if (HOST === 'plugin') {   // the plugin window's size (a VST/CLAP opens in its own window), on the title row
    var zNow = typeof STS_SHIM !== 'undefined' ? STS_SHIM.zoom() : 1.25;
    [1, 1.25, 1.5, 2].forEach(function (z, i) { pill('z:' + z, x + w - 64 + (i % 2) * 30, y + 9 + (i >> 1) * 14, 28, 12, Math.round(z * 100) + '%', zNow === z, LIME, 'button', null, 6); });
  } else text('v' + VERSION, x + w - 14, y + 27, F_MED, 8, DIM, 1, 1, 0.4);
  text('BASSLINE SYNTH & SEQUENCER', x + 14, y + 46, F_BOLD, 6, DIM, 1, 0, 1.1);
  var lines = [['KNOBS', 'drag · Shift fine · double-click resets'], ['STEPS', 'draw notes · click or drag the rows'], ['GENERATE', 'the pad · style, key, amounts, MUTATE'],
    ['SEND', 'to the selected slot · again = next slot'], ['PRESETS', 'click the name · disk saves to User'], ['SEQ OFF', 'play from MIDI · legato slides'], ['KEY', 'with SEQ on, a held key transposes']];
  lines.forEach(function (l, i) { var ly = y + 60 + i * 11.8; text(l[0], x + 14, ly, F_BOLD, 6.2, LIME, 0.9, 0, 1); text(l[1], x + 70, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text('© 2026 STEREOTAPE SYNDICATE · STS LABS' + (HOST === 'plugin' ? ' · V' + VERSION : ''), x + w / 2, y + h - 8, F_BOLD, 5.8, FAINT, 1, 0.5, 0.7);
}

// ==== look ===============================================================================================
var W = 1338, H = 169;

// ==== animation state ======================================================================================
var dirty = true, R = [], hover = null, drag = null, frameN = 0;
var shown = {}; SYNTH.concat(SWITCHES).forEach(function (p) { shown[p.k] = p.init; });
var flash = []; for (var f0 = 0; f0 < NS; f0++) flash.push(0);
var eng = { fc: 900, amp: 0, meg: 0, acap: 0, pitch: 48, acc: 0, fs: 44100, gate: 0 }, scope = [];
var noteFlash = 0, accFlash = 0, dispFc = 900, overlay = { text: '', label: '', a: 0 }, lastNtrig = -1;

function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, 16); if (!Array.isArray(h)) return;
  var c = h[A.METER_STEP];
  if (c !== cur) { cur = c; if (c >= 0 && c < NS) flash[c] = 1; dirty = true; }
  eng.fc = h[A.M_FC] || eng.fc; eng.amp = h[A.M_AMP]; eng.meg = h[A.M_MEG]; eng.acap = h[A.M_ACAP]; eng.pitch = h[A.M_PITCH];
  eng.acc = h[A.M_ACC]; eng.fs = h[A.M_FS] || 44100; eng.gate = h[A.M_GATE];
  if (h[A.M_NTRIG] !== lastNtrig) { if (lastNtrig >= 0) { noteFlash = 1; if (eng.acc > 0.5) accFlash = 1; } lastNtrig = h[A.M_NTRIG]; }
  var raw = buf.meter.peek(1, A.SCOPE, A.SCOPE_LEN), pos = h[A.M_SCPOS] | 0;
  if (Array.isArray(raw)) { scope = []; for (var i = 0; i < A.SCOPE_LEN; i++) scope.push(raw[(pos + 1 + i) % A.SCOPE_LEN]); }
}
function tick() {
  writePattern(); readEngine(); frameN++;
  var moving = false;
  SYNTH.concat(SWITCHES).forEach(function (p) {
    var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min;
    if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k];
  });
  for (var i = 0; i < NS; i++) if (flash[i] > 0.004) { flash[i] *= 0.84; moving = true; } else flash[i] = 0;
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  if (accFlash > 0.004) { accFlash *= 0.9; moving = true; } else accFlash = 0;
  var target = eng.amp > 0.002 ? eng.fc : baseCutoff();
  var nf = dispFc * Math.pow(target / dispFc, 0.5); if (Math.abs(Math.log(nf / dispFc)) > 0.002) moving = true; dispFc = nf;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (status.a > 0.01) { status.a -= 0.012; moving = true; } else status.a = 0;
  if (eng.amp > 0.002) spin += 0.006;
  if (genFlash > 0.01) { genFlash *= 0.86; moving = true; } else genFlash = 0;
  if (eng.amp > 0.0005 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();   // 25 fps, and only while something moves

// ==== formatting ===========================================================================================
function baseCutoff() { var ext = vals.extend > 0.5; return 270 * (ext ? 0.5 : 1) * (1 + (ext ? 15 : 7) * vals.cutoff / 100); }
function fmt(k, v) {
  if (k === 'cutoff') return hz(270 * (vals.extend > 0.5 ? 0.5 : 1) * (1 + (vals.extend > 0.5 ? 15 : 7) * v / 100));
  if (k === 'decay') return Math.round((0.2 + 1.8 * (v / 100) * (v / 100)) * 1000) + ' ms';
  if (k === 'tune') return (v > 0 ? '+' : '') + v.toFixed(1) + ' st';
  return Math.round(v) + '%';
}

// ==== controls =============================================================================================

// ==== sections =============================================================================================
var VX = 6, VW = 338, SX = 350, SW = 220, QX = 576, QW = 554, GNX = 576, GNW = 196;
var SQO = HOST === 'plugin' ? 0 : 202, SQY = HOST === 'plugin' ? 163 : 0;   // where the sequencer is drawn: after the generator (Live) or under the top row (plugin)
var BIG = [['cutoff', 'CUTOFF'], ['resonance', 'RESO'], ['envmod', 'ENV MOD'], ['decay', 'DECAY'], ['accent', 'ACCENT']];
var SMALL = [['tune', 'TUNE'], ['sub', 'SUB'], ['drive', 'DRIVE'], ['tone', 'TONE'], ['volume', 'VOLUME']];
// STS-ACID logo: the STS mark (STS_MARK, the brand's own path, unit square) in an acid gradient — it flares with
// every note and turns slowly while the instrument sounds — then the wordmark, STS light, ACID bold
function waveGlyph(on, hot) {   // stroke the glyph path: lit when selected
  g.set_line_cap('round');
  if (on) { rgba(LIME, 0.22); g.set_line_width(3.2); g.stroke_preserve(); rgba(LIME, 1); } else rgba(hot ? INK : FAINT, 1);
  g.set_line_width(1.4); g.stroke();
}
// the waveform switch: a lever between a saw and a square glyph
function waveSwitch(x, y) {
  var t = clamp01(shown.wave), hot = hover === 'sw:wave', sq = vals.wave > 0.5;
  R.push({ id: 'sw:wave', kind: 'toggle', extra: 'wave', x: x, y: y, w: 64, h: 19 });
  g.new_path(); g.move_to(x + 1, y + 14); g.line_to(x + 7, y + 5); g.line_to(x + 7, y + 14); g.line_to(x + 13, y + 5); g.line_to(x + 13, y + 14);
  waveGlyph(!sq, hot);
  var tx = x + 19, tw = 26;
  rr(tx, y + 3, tw, 13, 6.5); rgba([0, 0, 0], 0.5); g.fill();
  var kx = tx + 6.5 + t * (tw - 13);
  g.new_path(); g.arc(kx, y + 9.5, 5, 0, 2 * Math.PI); vgrad(y + 4, y + 15, [[0, mix(LIME, [1, 1, 1], 0.3), 1], [1, LIME, 1]]); g.fill();
  g.new_path(); g.arc(kx, y + 9.5, 5, 0, 2 * Math.PI); glowStroke(LIME, 0.4, 0.8);
  var qx = x + 50; g.new_path(); g.move_to(qx, y + 14); g.line_to(qx, y + 5); g.line_to(qx + 6, y + 5); g.line_to(qx + 6, y + 14); g.line_to(qx + 12, y + 14); g.line_to(qx + 12, y + 5);
  waveGlyph(sq, hot);
}
function voice() {
  panel(VX, 6, VW, 157);
  logo(16, 8, 'ACID');
  waveSwitch(160, 11);
  text('OCT', 228, 23.5, F_BOLD, 6.5, DIM, 1, 0, 1);
  segmented('sw:octave', 'octave', 245, 12, 54, 17, ['0', '−1', '−2'], CYAN);
  pill('sw:extend', 303, 12, 34, 17, 'EXT', vals.extend > 0.5, AMBER, 'toggle', 'extend');
  for (var k = 0; k < 5; k++) {
    var cx = VX + (VW / 5) * (k + 0.5);
    knob(BIG[k][0], cx, 66, 20, BIG[k][1], k === 4 ? PINK : LIME);
    knob(SMALL[k][0], cx, 131, 12.5, SMALL[k][1], k === 2 ? AMBER : CYAN);
  }
  g.new_path(); g.move_to(VX + 14, 109.5); g.line_to(VX + VW - 14, 109.5); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke();
}
// display: filter curve driven by the engine's live cutoff, oscilloscope, note, readouts
var FMIN = 30, FMAX = 16000;
function resAmt(res) { return 0.92 * (1 - (1 - res) * (1 - res)); }
function peakDb(r) { return r < 0.5 ? 8 * r : 4 + 22 * Math.pow((r - 0.5) / 0.42, 1.6); }
function curveDb(f, fc, q) {
  var x = f / fc, x2 = x * x;
  var res = 1 / ((1 - x2) * (1 - x2) + (x / q) * (x / q)), lp = 1 / ((1 - x2) * (1 - x2) + 2 * x2);
  return 10 * Math.log(res * lp) / Math.LN10;
}
function screen() {
  var x = SX, y = 6, w = SW, h = 157;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.045], 1], [1, [0.02, 0.022, 0.026], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 32, ph = 104;
  // grid
  [100, 1000, 10000].forEach(function (f) {
    var gx = px + pw * Math.log(f / FMIN) / Math.log(FMAX / FMIN);
    g.new_path(); g.move_to(gx + 0.5, py); g.line_to(gx + 0.5, py + ph); rgba([1, 1, 1], 0.045); g.set_line_width(1); g.stroke();
    text(f >= 1000 ? (f / 1000) + 'k' : '' + f, gx + 3, py + ph - 3, F_BOLD, 6, FAINT, 0.8, 0, 0.5);
  });
  for (var gy = 0; gy <= 4; gy++) { var yy = Math.round(py + (ph * gy) / 4) + 0.5; g.new_path(); g.move_to(px, yy); g.line_to(px + pw, yy); rgba([1, 1, 1], gy === 1 ? 0.06 : 0.03); g.set_line_width(1); g.stroke(); }
  // oscilloscope (behind): a stable window starting on a rising zero crossing, about two and a half periods
  if (scope.length && eng.amp > 0.0005) {
    var period = eng.fs / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 2.5)));
    var st = scope.length - n - 1; while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    var peak = 0.05; for (var i = 0; i < n; i++) peak = Math.max(peak, Math.abs(scope[st + i]));
    g.new_path();
    for (var j = 0; j < n; j++) { var sx = px + (pw * j) / (n - 1), sy = py + ph * 0.5 - (scope[st + j] / peak) * ph * 0.36; if (j) g.line_to(sx, sy); else g.move_to(sx, sy); }
    rgba(INK, 0.1); g.set_line_width(3); g.stroke_preserve(); rgba(INK, 0.32); g.set_line_width(1.1); g.stroke();
  }
  // filter response: 0 dB at a quarter of the height, +30 dB at the top
  var q = Math.max(0.707, Math.pow(10, peakDb(resAmt(vals.resonance / 100)) / 20)), fc = Math.max(FMIN, Math.min(FMAX, dispFc));
  var y0 = py + ph * 0.3, yOf = function (db) { return db > 0 ? y0 - (db / 30) * (y0 - py) : y0 + (-db / 54) * (py + ph - y0); };
  // the curve until it leaves through the floor of the display
  var pts = [], floor = py + ph;
  for (var k = 0; k <= 110; k++) {
    var f = FMIN * Math.pow(FMAX / FMIN, k / 110), yk = yOf(Math.min(30, curveDb(f, fc, q))), xk = px + (pw * k) / 110;
    if (yk >= floor) { if (pts.length) { var lp = pts[pts.length - 1], t = (floor - lp[1]) / (yk - lp[1]); pts.push([lp[0] + (xk - lp[0]) * t, floor]); } break; }
    pts.push([xk, yk]);
  }
  var lastX = pts[pts.length - 1][0];
  g.new_path(); g.move_to(pts[0][0], floor); pts.forEach(function (p) { g.line_to(p[0], p[1]); }); g.line_to(lastX, floor); g.close_path();
  vgrad(py, py + ph, [[0, LIME, 0.28], [0.6, LIME, 0.07], [1, LIME, 0]]); g.fill();
  g.new_path(); pts.forEach(function (p, i) { if (i) g.line_to(p[0], p[1]); else g.move_to(p[0], p[1]); });
  glowStroke(LIME, 0.95, 1.7);
  var cxp = px + pw * Math.log(fc / FMIN) / Math.log(FMAX / FMIN), cyp = Math.max(py + 3, yOf(Math.min(30, curveDb(fc, fc, q))));
  g.new_path(); g.arc(cxp, cyp, 3 + 2 * noteFlash, 0, 2 * Math.PI); rgba(LIME, 0.25); g.fill(); g.new_path(); g.arc(cxp, cyp, 1.8, 0, 2 * Math.PI); rgba([1, 1, 1], 0.95); g.fill();
  // readouts
  var live = eng.amp > 0.002;
  text(live ? noteName(eng.pitch) : '—', x + 12, py + 21, F_LIGHT, 20, INK, live ? 0.95 : 0.35, 0, 0);
  if (accFlash > 0.02) pill('none', x + 50, py + 9, 42, 12, 'ACCENT', true, PINK, 'label');
  text(hz(dispFc), x + w - 12, py + 13, F_MED, 10, LIME, 1, 1, 0.3);
  text('RESO ' + Math.round(vals.resonance) + '%', x + w - 12, py + 24, F_BOLD, 6, DIM, 1, 1, 1);
  // envelopes
  if (status.a > 0.02) text(status.text, x + w / 2, y + h - 8, F_BOLD, 6.5, LIME, Math.min(1, status.a * 2), 0.5, 0.8);
  else [['ENV', eng.meg, LIME], ['VCA', Math.min(1, eng.amp / 1.9), INK]].forEach(function (b, i) {
    var bx = x + 10 + i * 104, by = y + h - 11, bw = 72; text(b[0], bx, by + 3, F_BOLD, 6, FAINT, 1, 0, 1);
    rr(bx + 22, by, bw, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill();
    if (b[1] > 0.003) { rr(bx + 22, by, bw * clamp01(b[1]), 3, 1.5); rgba(b[2], 0.85); g.fill(); }
  });
  // the value being edited
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.03, 0.035, 0.04], 0.86 * overlay.a); g.fill(); rr(ox + 0.5, oy + 0.5, ow - 1, 33, 8); rgba(LIME, 0.35 * overlay.a); g.set_line_width(1); g.stroke();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7, DIM, overlay.a, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, LIME, overlay.a, 0.5, 0.2);
  }
  presetBar(x, y, w);
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
  // rim; an accent flashes it pink
  if (accFlash > 0.01) { rr(x + 1, y + 1, w - 2, h - 2, 6.5); glowStroke(PINK, accFlash * 0.7, 1); }
}

// the preset bar on top of the display: bank, ‹ name ›, save
function presetBar(x, y, w) {
  var by = y + 8, bh = 16, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot;
  var hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 50, h: bh }, { id: 'p:prev', kind: 'button', x: x + 60, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 76, y: by, w: w - 120, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 44, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 26, y: by, w: 18, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 48, bh - 2, 4); rgba(browse ? LIME : [1, 1, 1], browse ? 0.9 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 40, F_BOLD, 6.5, 0.9), x + 33, by + 10.5, F_BOLD, 6.5, browse ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 0.9);
  chevron(x + 68, by + 8, -1, hover === 'p:prev'); chevron(x + w - 36, by + 8, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 128, F_MED, 9.5, 0), x + 76 + (w - 120) / 2, by + 11.5, F_MED, 9.5, hn ? LIME : INK, 1, 0.5, 0);
  // save: a disk
  var sx = x + w - 17, sy = by + 8, hs = hover === 'p:save'; rgba(hs ? LIME : DIM, 1); g.set_line_width(1.2);
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
// the browser, over the display: bank tabs, a two-column list, actions
var PER_PAGE = 12;
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 28;
  rr(x + 1, y + 26, w - 2, h - 27, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs (three at a time)
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 6, y: ty, w: 14, h: 14 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 14, h: 14 });
  if (banks.length > 3) { chevron(x + 13, ty + 7, -1, hover === 'br:tabprev'); chevron(x + w - 13, ty + 7, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tx = x + 22 + t * 60, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'tab', bank: bi, x: tx, y: ty, w: 56, h: 14 });
    rr(tx, ty, 56, 14, 7); rgba(sel ? LIME : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), 48, F_BOLD, 6.5, 0.8), tx + 28, ty + 9.5, F_BOLD, 6.5, sel ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 0.8);
  }
  // presets
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 19;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk icon' : 'Empty bank', x + w / 2, ly + 46, F_MED, 8.5, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 12 });
    if (cur0 || hp) { rr(ix, iy, iw, 12, 4); rgba(cur0 ? LIME : [1, 1, 1], cur0 ? 0.16 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 10, F_MED, 8.5, 0), ix + 6, iy + 9, F_MED, 8.5, cur0 ? LIME : INK, cur0 ? 1 : 0.85, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 21;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 64, y: gy0, w: 14, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 14, h: 14 });
    chevron(x + w - 57, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 31, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 9.5, F_BOLD, 6, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 28], ['br:export', 'EXPORT', 34], ['br:del', 'DELETE', 34, false, PINK]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 14, a[1], !!a[3], a[4] || LIME, 'button', null, 6); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 14, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}
// the GENERATOR box: everything in view — the GENERATE pad, style and key, the four amounts, MUTATE / UNDO and
// SEND TO SLOT (the line goes to a clip right after it is made; press again for the next slot)
var genFlash = 0, diceTurn = 0;
function dice(cx, cy, size, a, col) {
  var ca = Math.cos(a), sa = Math.sin(a), P = function (u, v) { return [cx + u * ca - v * sa, cy + u * sa + v * ca]; }, h = size / 2, c = [P(-h, -h), P(h, -h), P(h, h), P(-h, h)];
  g.new_path(); g.move_to(c[0][0], c[0][1]); for (var k = 1; k < 4; k++) g.line_to(c[k][0], c[k][1]); g.close_path(); rgba(col, 1); g.set_line_width(1.6); g.stroke();
  var d = size * 0.27; [[-d, -d], [d, -d], [0, 0], [-d, d], [d, d]].forEach(function (o) { var q = P(o[0], o[1]); g.new_path(); g.arc(q[0], q[1], size * 0.085, 0, 2 * Math.PI); g.fill(); });
}
function genSlider(key, label, x, y, w, col) {
  var v = gen[key], id = 'g:sl:' + key, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'gslider', key: key, x: x - 4, y: y, w: w + 8, h: 19 });
  text(label, x, y + 7, F_BOLD, 6.8, hot ? INK : DIM, 1, 0, 1); text(Math.round(v * 100) + '%', x + w, y + 7, F_MED, 7.5, hot ? col : INK, 0.85, 1, 0);
  rr(x, y + 12, w, 3.5, 1.75); rgba([1, 1, 1], 0.09); g.fill();
  if (v > 0.01) { rr(x, y + 12, w * v, 3.5, 1.75); rgba(col, 0.95); g.fill(); }
  g.new_path(); g.move_to(x + w * 0.5 + 0.5, y + 10.5); g.line_to(x + w * 0.5 + 0.5, y + 17); rgba([1, 1, 1], 0.2); g.set_line_width(1); g.stroke();
  g.new_path(); g.arc(x + w * v, y + 13.75, hot ? 4.8 : 4, 0, 2 * Math.PI); rgba(INK, 1); g.fill();
}
function generatorColumn() {
  var x = GNX, y = 6, w = GNW, h = 157, ix = x + 10, iw = w - 20;
  panel(x, y, w, h);
  text('GENERATOR', ix + 2, y + 14, F_BOLD, 6.5, LIME, 0.9, 0, 1.6);
  // the pad
  var py = y + 19, ph = 34, hot = hover === 'g:quick', fl = genFlash;
  R.push({ id: 'g:quick', kind: 'button', x: ix, y: py, w: iw, h: ph });
  if (fl > 0.02) { rr(ix - 3 * fl, py - 3 * fl, iw + 6 * fl, ph + 6 * fl, 11); rgba(LIME, 0.25 * fl); g.fill(); }
  rr(ix, py, iw, ph, 9); vgrad(py, py + ph, [[0, mix(LIME, [1, 1, 1], hot ? 0.34 : 0.16 + 0.2 * fl), 1], [1, mix(LIME, [0, 0, 0], 0.08), 1]]); g.fill();
  rr(ix, py, iw, ph, 9); glowStroke(LIME, hot ? 0.95 : 0.55 + 0.4 * Math.max(fl, noteFlash * 0.4), 1.2);
  rr(ix + 1, py + 1, iw - 2, ph / 2, 8); vgrad(py, py + ph / 2, [[0, [1, 1, 1], 0.26], [1, [1, 1, 1], 0]]); g.fill();
  var ink = [0.05, 0.07, 0.03]; dice(ix + 26, py + ph / 2, 15, diceTurn, ink);
  text('GENERATE', ix + 26 + (iw - 26) / 2, py + ph / 2 + 4, F_BOLD, 10.5, ink, 1, 0.5, 1.8);
  // style and key
  selector('q:style', ix, y + 58, iw, 17, GEN_STYLES[gen.style], LIME);
  selector('q:root', ix, y + 78, 62, 17, gen.root < 0 ? 'LIVE' : NAMES[gen.root], CYAN);
  selector('q:scale', ix + 66, y + 78, iw - 66, 17, GEN_SCALES[gen.scale], CYAN);
  // the amounts (50 % = the style's own; double-click resets)
  var sw = (iw - 12) / 2;
  genSlider('density', 'DENSITY', ix + 2, y + 99, sw, LIME); genSlider('accents', 'ACCENTS', ix + sw + 12, y + 99, sw, PINK);
  genSlider('slides', 'SLIDES', ix + 2, y + 119, sw, CYAN); genSlider('octaves', 'OCTAVES', ix + sw + 12, y + 119, sw, LIME);
  // MUTATE · UNDO · SEND TO SLOT
  var by = y + 140;
  pill('g:mut', ix, by, 52, 15, 'MUTATE', false, CYAN, 'button', null, 6.5);
  pill('g:undo', ix + 56, by, 40, 15, 'UNDO', false, LIME, 'button', null, 6.5);
  var mx = ix + 100, mw = iw - 100, hm = hover === 'midi';
  R.push({ id: 'midi', kind: 'button', x: mx, y: by, w: mw, h: 15 });
  rr(mx, by, mw, 15, 7.5); vgrad(by, by + 15, [[0, mix(CYAN, [1, 1, 1], hm ? 0.3 : 0.12), 1], [1, CYAN, 1]]); g.fill(); rr(mx, by, mw, 15, 7.5); glowStroke(CYAN, hm ? 0.8 : 0.4, 1);
  text('SEND TO SLOT', mx + mw / 2, by + 10.5, F_BOLD, 6.8, [0.03, 0.08, 0.1], 1, 0.5, 0.8);
}
// sequencer
// the sequencer's geometry: the Live strip's (drawn SQO to the right of the generator), or the plugin window's (a full-width
// row under voice · display · generator, drawn SQY lower, same scale, wider steps and a taller note lane)
var SQ = HOST === 'plugin'
  ? { x: 6, w: 766, h: 206, mode: 18, field: 212, br: 266, brW: 402, icons: 680, label: 16, gx: 56, cw: 38, laneY: 40, laneH: 92, rows: [142, 157, 172, 187], knobX: 726, knobY: [84, 156], knobR: 15 }
  : { x: 576, w: 554, h: 157, mode: 12, field: 204, br: 256, brW: 238, icons: 500, label: 10, gx: 42, cw: 27, laneY: 36, laneH: 64, rows: [104, 118, 132, 146], knobX: 516, knobY: [70, 128], knobR: 13 };
var GX = SQ.x + SQ.gx, CW = SQ.cw, LANE_Y = SQ.laneY, LANE_H = SQ.laneH, ROWS = [['oct', 'OCT', SQ.rows[0]], ['acc', 'ACC', SQ.rows[1]], ['slide', 'SLIDE', SQ.rows[2]], ['gate', 'GATE', SQ.rows[3]]];
function noteY(n) { return LANE_Y + LANE_H - 11 - (n / 12) * (LANE_H - 26); }
function sequencer() {
  panel(SQ.x, 6, SQ.w, SQ.h);
  var on = vals.seqon > 0.5, live = vals.sync > 0.5, len = Math.round(vals.seqlen) || 16;
  // header
  stsSeqSync(stsSeqMode(SQ.x + SQ.mode, 12, 'seqon', ['OFF', 'SEQ']), 12, 'sync', live);   // the family's SEQ header: mode, clock, tempo
  field('f:seqlen', 'seqlen', SQ.x + SQ.field, 12, 48, 16, '' + len, 'STEPS', false);
  // pattern browser
  var bx = SQ.x + SQ.br, bw = SQ.brW, hotP = hover === 'b:pat';
  rr(bx, 12, bw, 17, 4); rgba([0, 0, 0], 0.35); g.fill();
  R.push({ id: 'b:prev', kind: 'button', x: bx, y: 12, w: 18, h: 17 }, { id: 'b:next', kind: 'button', x: bx + bw - 18, y: 12, w: 18, h: 17 }, { id: 'b:pat', kind: 'button', x: bx + 18, y: 12, w: bw - 36, h: 17 });
  chevron(bx + 9, 20.5, -1, hover === 'b:prev'); chevron(bx + bw - 9, 20.5, 1, hover === 'b:next');
  text(fit(patName, bw - 40, F_MED, 9.5, 0.2), bx + bw / 2, 24, F_MED, 9.5, hotP ? LIME : INK, 1, 0.5, 0.2);
  iconButton('b:clear', SQ.x + SQ.icons, 12, 15, 17, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
  iconButton('b:left', SQ.x + SQ.icons + 17, 12, 15, 17, function (cx, cy) { arrow(cx, cy, -0.8); });
  iconButton('b:right', SQ.x + SQ.icons + 34, 12, 15, 17, function (cx, cy) { arrow(cx, cy, 0.8); });
  // row labels
  text('NOTE', SQ.x + SQ.label, LANE_Y + 10, F_BOLD, 6.5, FAINT, 1, 0, 1.2);
  ROWS.forEach(function (r) { text(r[1], SQ.x + SQ.label, r[2] + 8.5, F_BOLD, 6.5, FAINT, 1, 0, 1.2); });
  // columns
  for (var i = 0; i < NS; i++) {
    var x = GX + i * CW, s = steps[i], act = i < len, playing = on && i === cur, fl = on ? flash[i] : 0, gate = s.gate > 0.5, dimA = (act ? 1 : 0.32) * (on ? 1 : 0.45);
    var hotN = hover === 'note:' + i;
    R.push({ id: 'note:' + i, kind: 'note', i: i, x: x, y: LANE_Y, w: CW - 3, h: LANE_H });
    rr(x, LANE_Y, CW - 3, LANE_H, 4);
    vgrad(LANE_Y, LANE_Y + LANE_H, [[0, playing ? LIME : [1, 1, 1], (playing ? 0.1 + 0.16 * fl : (i % 4 === 0 ? 0.055 : 0.032) + (hotN ? 0.03 : 0)) * dimA], [1, [1, 1, 1], (i % 4 === 0 ? 0.03 : 0.015) * dimA]]); g.fill();
    if (playing || fl > 0.02) { rr(x + 3, LANE_Y, CW - 9, 2, 1); rgba(LIME, Math.max(fl, playing ? 0.5 : 0)); g.fill(); }
    text(gate ? NAMES[s.note % 12] + (s.note === 12 ? '+' : '') : '·', x + (CW - 3) / 2, LANE_Y + 11, F_MED, 8, gate ? INK : FAINT, (gate ? 0.85 : 0.6) * dimA, 0.5, 0);
    // the note capsule (an accent is pink, octave marks above / below); it pops when its step plays
    var ny = noteY(s.note | 0), oct = (s.oct | 0) - 1, pop = 1 + 0.35 * fl, cw = (CW - 9) * pop, cxl = x + (CW - 3) / 2 - cw / 2, col = s.acc > 0.5 ? PINK : LIME;
    if (gate) {
      rr(cxl, ny - 3, cw, 6, 3); vgrad(ny - 3, ny + 3, [[0, mix(col, [1, 1, 1], 0.35), dimA], [1, col, dimA]]); g.fill();
      rr(cxl, ny - 3, cw, 6, 3); glowStroke(col, (0.35 + 0.65 * fl) * dimA, 0.8);
      if (oct !== 0) { var ty = oct > 0 ? ny - 8 : ny + 8, dy = oct > 0 ? -1 : 1, mx = x + (CW - 3) / 2; g.new_path(); g.move_to(mx - 3, ty - dy * 1.5); g.line_to(mx + 3, ty - dy * 1.5); g.line_to(mx, ty + dy * 2); g.close_path(); rgba(oct > 0 ? LIME : BLUE, 0.9 * dimA); g.fill(); }
    } else { rr(cxl + 3, ny - 1, cw - 6, 2, 1); rgba([1, 1, 1], 0.1 * dimA); g.fill(); }
    // rows
    ROWS.forEach(function (r) {
      var k = r[0], id = 'cell:' + k + ':' + i, ry = r[2], cOn, lab = '';
      if (k === 'oct') { cOn = oct !== 0; lab = oct > 0 ? '+1' : oct < 0 ? '−1' : ''; } else cOn = s[k] > 0.5;
      var colr = k === 'acc' ? PINK : k === 'slide' ? CYAN : k === 'oct' ? (oct > 0 ? LIME : BLUE) : LIME;
      var hot = hover === id; R.push({ id: id, kind: 'cell', k: k, i: i, x: x, y: ry, w: CW - 3, h: 12 });
      rr(x + 1.5, ry, CW - 6, 11, 5.5);
      if (cOn) { vgrad(ry, ry + 11, [[0, mix(colr, [1, 1, 1], 0.2), 0.92 * dimA], [1, colr, 0.92 * dimA]]); g.fill(); if (fl > 0.05) { rr(x + 1.5, ry, CW - 6, 11, 5.5); glowStroke(colr, fl * 0.6, 1); } }
      else { rgba([1, 1, 1], (hot ? 0.11 : 0.045) * dimA); g.fill(); }
      if (lab) text(lab, x + (CW - 3) / 2, ry + 8.5, F_BOLD, 6.5, [0.05, 0.06, 0.08], dimA, 0.5, 0);
    });
  }
  // slides: a cyan arc from a note into the next one
  for (var j = 0; j + 1 < Math.min(NS, len); j++) {
    var a = steps[j], b = steps[j + 1]; if (!(a.slide > 0.5 && a.gate > 0.5 && b.gate > 0.5)) continue;
    var x1 = GX + j * CW + (CW - 3) / 2 + 6, x2 = GX + (j + 1) * CW + (CW - 3) / 2 - 6, y1 = noteY(a.note | 0), y2 = noteY(b.note | 0);
    g.new_path(); g.move_to(x1, y1); g.curve_to(x1 + 8, y1, x2 - 8, y2, x2, y2); glowStroke(CYAN, on ? 0.9 : 0.4, 1.3);
  }
  knob('swing', SQ.x + SQ.knobX, SQ.knobY[0], SQ.knobR, 'SWING', CYAN);
  knob('gatelen', SQ.x + SQ.knobX, SQ.knobY[1], SQ.knobR, 'GATE', LIME);
  if (!on) { rr(GX + 7 * CW - 20, LANE_Y + LANE_H / 2 - 9, 94, 18, 9); rgba([0, 0, 0], 0.6); g.fill(); text('MIDI PLAY', GX + 7 * CW + 27, LANE_Y + LANE_H / 2 + 3, F_BOLD, 6.5, DIM, 1, 0.5, 1); }
}

function paint() {
  R = [];
  W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.085, 0.09, 0.105], 1], [1, [0.045, 0.048, 0.056], 1]]); g.rectangle(0, 0, W, H); g.fill();
  voice(); screen(); generatorColumn();
  var r0 = R.length; g.save(); g.translate(SQO, SQY); sequencer(); g.restore();
  for (var i = r0; i < R.length; i++) { R[i].x += SQO; R[i].y += SQY; }
}

// ==== mouse ================================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function knobLabel(k) { var all = BIG.concat(SMALL, [['swing', 'SWING'], ['gatelen', 'GATE LENGTH']]); for (var i = 0; i < all.length; i++) if (all[i][0] === k) return all[i][1]; return k.toUpperCase(); }
function noteFromY(y) { y -= SQY; return Math.max(0, Math.min(12, Math.round(((LANE_Y + LANE_H - 11 - y) / (LANE_H - 26)) * 12))); }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return; }   // a click outside closes it
  if (!r) return;
  if (r.id.indexOf('z:') === 0) { outlet(1, 'zoom', +r.id.slice(2)); dirty = true; return; }   // plugin only
  if (r.kind === 'about' || r.id === 'logo') { about = !about && r.id === 'logo'; if (about) browse = null; }
  else if (r.id === 'midi') sendMidi();
  else if (r.id === 'g:quick') generateNow();
  else if (r.kind === 'block') { }
  else if (r.kind === 'gsel') { var gk = r.key.split(':')[1]; if (gk === 'root') gen.root = HOST === 'plugin' ? (gen.root + r.d + 12) % 12 : ((gen.root + 1 + r.d + 13) % 13) - 1;   /* the plugin has no LIVE key */ else { var n = gk === 'style' ? GEN_STYLES.length : GEN_SCALES.length; gen[gk] = (gen[gk] + r.d + n) % n; } }
  else if (r.kind === 'gslider') { drag = { id: r.id, gkey: r.key, x0: r.x + 4, w: r.w - 8 }; gen[r.key] = clamp01((x - drag.x0) / drag.w); }
  else if (r.id === 'g:mut') mutateNow();
  else if (r.id === 'g:undo') undo();
  else if (r.kind === 'preset') { if (browse && browse.pat) applyPattern(PAT_GROUPS[r.bank].presets[r.i].i); else applyPreset(r.bank, r.i); }
  else if (r.kind === 'tab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + browseList().length) % browseList().length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % browseList().length; browse.page = 0; }
  else if (r.id === 'br:mode') { if (browse.pat) browse = { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; else { var pg = patternGroupOf(patIdx); browse = { pat: true, bank: pg[0], page: Math.floor(pg[1] / PER_PAGE) }; } }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') outlet(1, 'name');
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(knobLabel(r.k), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'field') drag = { id: r.id, k: r.k, y: y, v: vals[r.k] };
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  else if (r.kind === 'note') { setStep(r.i, 'note', noteFromY(y)); if (steps[r.i].gate < 0.5) setStep(r.i, 'gate', 1); drag = { id: 'notes', last: r.i }; }
  else if (r.kind === 'cell') {
    var s = steps[r.i], o = s.oct | 0, v = r.k === 'oct' ? (o === 1 ? 2 : o === 2 ? 0 : 1) : (s[r.k] > 0.5 ? 0 : 1);   // octave: 0 → +1 → −1 → 0
    setStep(r.i, r.k, v); drag = { id: 'paint', k: r.k, v: v, last: r.i };
  }
  else if (r.id === 'b:prev') choosePattern(-1);
  else if (r.id === 'b:next') choosePattern(1);
  else if (r.id === 'b:pat') { if (browse && browse.pat) browse = null; else { var pg0 = patternGroupOf(patIdx); browse = { pat: true, bank: pg0[0], page: Math.floor(pg0[1] / PER_PAGE) }; about = false; } }
  else if (r.id === 'b:clear') clearPattern();
  else if (r.id === 'b:left') shift(-1);
  else if (r.id === 'b:right') shift(1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { drag = null; dirty = true; return; }
  if (drag.gkey) { gen[drag.gkey] = clamp01((x - drag.x0) / drag.w); dirty = true; return; }
  if (drag.id === 'notes' || drag.id === 'paint') {
    var i = Math.floor((x - GX - SQO) / CW); if (i < 0 || i >= NS) return;
    if (drag.id === 'notes') { var n = noteFromY(y); if ((steps[i].note | 0) !== n) setStep(i, 'note', n); if (steps[i].gate < 0.5) setStep(i, 'gate', 1); }
    else if (i !== drag.last && (steps[i][drag.k] | 0) !== drag.v) setStep(i, drag.k, drag.v);
    drag.last = i; return;
  }
  var p = spec[drag.k], range = p.max - p.min, dy = drag.y - y, v;
  if (drag.id.charAt(0) === 'k') v = drag.v + (dy / (shiftKey ? 900 : 150)) * range;
  else if (drag.k === 'bpm') v = Math.round((drag.v + dy * (shiftKey ? 0.05 : 0.5)) * 10) / 10;
  else v = Math.round(drag.v + dy / 7);
  setVal(drag.k, v);
  if (drag.id.charAt(0) === 'k') showOverlay(knobLabel(drag.k), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) {
  var r = hit(x, y); if (!r) return;
  if (r.kind === 'gslider') { gen[r.key] = 0.5; dirty = true; return; }
  if (r.kind === 'knob' || r.kind === 'field') { setVal(r.k, spec[r.k].init); if (r.kind === 'knob') showOverlay(knobLabel(r.k), fmt(r.k, spec[r.k].init)); drag = null; }
  else if (r.kind === 'note') setStep(r.i, 'gate', steps[r.i].gate > 0.5 ? 0 : 1);
}
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }
