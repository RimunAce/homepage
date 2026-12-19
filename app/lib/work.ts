export const work = {
  aquams: {
    name: "AQUAMS",
    subtitle: "Air Quality Monitoring System in Schools",
    summary: "I worked with government teams to explore how schools in Sabah could use AI forecasts to anticipate changes in air quality.",
    contribution: "Our specialists built the monitors on site. I explored how schools could use AI forecasts alongside the readings. AQUAMS forecasts weather and air quality and flags unusual readings.",
    question: "Is this reading unusual?",
    context: "A number on its own tells you very little about the air outside a school. A spike in one district can disappear in a statewide average.",
    approach: "The Sabah dashboard lets you pick a district and station. It puts the latest index beside a 24-hour trend and identifies the pollutant driving the reading. In the Penampang screenshot, that’s PM2.5.",
    example: "Compare 07:00 and 08:00 on the graph. The fine particle concentration more than doubles in an hour. The example uses historical model estimates for the Penampang area.",
  },
  "compliance-system": {
    name: "Compliance System",
    subtitle: "Environmental Protection Department",
    summary: "I worked with the Environmental Protection Department on an internal system for reporting, analysing and archiving environmental compliance records.",
    contribution: "I worked with the team on how officers report, analyse and archive compliance records. Being able to find an earlier report matters when you’re reviewing the same development project again.",
    question: "Whose report is it?",
    context: "A development project has an officer responsible for it. Before a report can reach the right person, the department needs a record of both the project assignment and the reporting structure.",
    approach: "The admin portal puts the organisation chart and project assignments together. Administrators can connect officers to supervisors and assign projects individually. Reporting, deadlines and the audit log are available from the same navigation bar.",
    example: "Open the portal preview to inspect the two parts of the admin screen. It shows the interface in Malay without exposing any project files.",
  },
  greenmiles: {
    name: "GreenMiles",
    subtitle: "UMS EcoCampus",
    summary: "I contributed to GreenMiles at Universiti Malaysia Sabah, helping people compare travel emissions and find safer routes by day and at night.",
    contribution: "I helped UMS EcoCampus calculate carbon emissions for each trip and suggest safer routes. I also worked on how GreenMiles switches between day and night. A shortcut I’d take at noon might be a poor choice after dark.",
    question: "How far is the walk, really?",
    context: "The Boat House looks close to the UMS Clock Tower on a map. The paths between them take a long detour to the north. A straight line would miss most of that walk.",
    approach: "GreenMiles follows the campus path network and takes lighting into account where that information is available. You can also compare the emissions of different ways to make the same trip.",
    example: "Choose a destination to trace a daytime walk from near the Clock Tower. Distances run between the nearest connected points on the path network. These examples use a saved map from October 2026. Open GreenMiles to plan a trip.",
  },
};

export type WorkId = keyof typeof work;
export const workIds = Object.keys(work) as WorkId[];
export const greenMilesUrl = "https://greenmilesums.respire.my/";
