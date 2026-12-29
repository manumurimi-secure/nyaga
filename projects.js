// EDIT YOUR PROJECTS HERE. A photo can be a web link or your own file, e.g. 'images/job1.jpg'.
const u = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;
const PHOTOS = {
  wall: [u('1676210134188-4c05dd172f89'), 'Plumber working on a pipe in a wall'],
  cabinet: [u('1676210133055-eab6ef033ce3'), 'Plumber working on a pipe in a cabinet'],
  heater: [u('1676210134190-3f2c0d5cf58d'), 'Plumber fixing a water heater'],
  toilet: [u('1676210134050-6f12c6898395'), 'Plumber working on a toilet'],
  valves: [u('1748442001865-5583ec02ae22'), 'Inspecting pipes and valves'],
  tools: [u('1771122453274-d3270e73cf94'), 'Tool bag'],
  drain: [u('1779518083245-bb0397ac17f9'), 'Worker repairing a manhole cover'],
  dig: [u('1796004891687-5194db3c9d9c'), 'Digging beside a foundation wall']
};
const PROJECTS = [
  { id: 'water-heater', title: 'Water heater replacement', summary: 'An old, unreliable heater swapped for a new unit.', photos: ['heater','valves','tools'],
    problem: 'The household had no dependable hot water.', work: ['Checked the old unit and its connections','Removed the heater and fitted the new one','Tested for leaks and correct temperature'], result: 'Hot water restored and the connections left tidy.' },
  { id: 'kitchen-pipe', title: 'Kitchen sink leak repair', summary: 'A hidden leak under the sink traced and fixed.', photos: ['cabinet','wall','tools'],
    problem: 'Water was collecting inside the cabinet under the sink.', work: ['Traced the source of the leak','Replaced the damaged section of pipe','Ran the taps to confirm a dry seal'], result: 'The leak stopped and the cabinet could dry out.' },
  { id: 'toilet-install', title: 'Toilet installation', summary: 'A faulty toilet removed and a new one fitted.', photos: ['toilet','cabinet','tools'],
    problem: 'The toilet kept running and wasting water.', work: ['Removed the old toilet','Fitted and sealed the new one','Tested the flush and fill'], result: 'A working toilet with no running water or leaks.' },
  { id: 'drain-clearing', title: 'Outside drain clearing', summary: 'A blocked outdoor drain opened and checked.', photos: ['drain','dig','valves'],
    problem: 'Waste water was backing up outside the building.', work: ['Opened the access point','Cleared the blockage','Flushed the line to check the flow'], result: 'Water flowing freely again.' }
];
