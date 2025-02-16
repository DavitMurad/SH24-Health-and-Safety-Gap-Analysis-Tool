// evaluationData.ts

interface User {
  username: string;
  email: string;
  id: number;
}

interface Company {
  name: string,
  slug: string,
  id: number,

}

interface Report {
  title: string,
  id: number,

}

interface Category {
  id: number;
  categoryName: string;
  slug: string;
  questions: Array<Point>
}

interface CompanyReport {
  company: Company,
  report: Report,
  slug: string,
};

interface CategoryReport {
  company: Company,
  report: Report,
  category: Category,
  score: number,
}

interface Point{
  title: string,
}

interface PointCategoryReport {
  company: Company,
  report: Report,
  category: Category,
  point: Point,
  result: number,
}

export const categories: string[] = [
    "H&S Policy",
    "H&S Management",
    "H&S Documented System",
    "H&S Meetings",
    "H&S Performance Measurement",
    "H&S Committee & Representatives",
    "H&S Incident Investigation Process",
    "H&S Incident Reporting Process",
    "H&S Training Plan",
    "Risk Management Process",
    "H&S Audit & Inspection Process",
    "H&S Improvement Planning"
  ];
  
  export interface EvaluationPoint {
    id: string;
    title: string;
  }
  
  export const evaluations: { [key: string]: EvaluationPoint[] } = {
    "H&S Policy": [
      { id: "1.1", title: "1.1 The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees." },
      { id: "1.2", title: "1.2 The organisation understands its responsibilities for H&S towards employees, customers, visitors and members of the public." },
      { id: "1.3", title: "1.3 The organisation regards the health and safety of employees as an important business objective." },
      { id: "1.4", title: "1.4 The organisation is committed to continuous improvement in health and safety." },
      { id: "1.5", title: "1.5 A named Director or Senior Manager is given overall responsibility for implementing & reviewing the policy." },
      { id: "1.6", title: "1.6 The organisation commits to ensuring that all employees are competent to do their jobs safely." },
      { id: "1.7", title: "1.7 Employees and safety representatives are encouraged to be involved in the health and safety effort." },
      { id: "1.8", title: "1.8 Key persons responsible for health and safety are detailed in the policy documentation." },
      { id: "1.9", title: "1.9 The arrangements for managing health and safety in practice are documented in a management system." },
      { id: "1.10", title: "1.10 The organisation reviews its health and safety policy regularly and can demonstrate this." }
    ],
    "H&S Management": [
      { id: "2.1", title: "2.1 The organisation has identified competent persons responsible for health and safety advisory roles (including consultants)" },
      { id: "2.2", title: "2.2 The organisational responsibilities for all aspects of health and safety have been defined and allocated to our managers, supervisors, and team leaders, this is set out in a written document/accountability chart." },
      { id: "2.3", title: "2.3 The organisation has a clear system and process for the identification and management of all workplace hazards and the development of appropriate risk assessments." },
      { id: "2.4", title: "2.4 The organisation provides clear information to people working on our sites about the hazards and risks and about the risk control measures and safe systems of work which are all easily accessible in the relevant work areas." },
      { id: "2.5", title: "2.5 The organisation has a clear process for the management of our suppliers, and we provide information to persons working on behalf of the organisation (i.e. contractors, visiting drivers) regarding site hazards and risks and about the control measures in place to protect them." },
      { id: "2.6", title: "2.6 The organisation discusses health and safety regularly at a specific health and safety meeting & health and safety is on the agenda of board/senior executive meetings, management meetings and briefings." },
      { id: "2.7", title: "2.7 The organisation has a process for all employees and suppliers to be able to report any incidents, events and observations in a fair and approachable way." },
      { id: "2.8", title: "2.8 The organisation has a robust incident investigation procedure which we use following all incidents to identify immediate, root and underlying causes." },
      { id: "2.9", title: "2.9 The organisation has a robust system for measuring our safety performance using leading and lagging indicators." },
      { id: "2.10", title: "2.10 The organisation has robust audit and inspection processes in place which help us determine our level of compliance from both a system and operational perspective." }
    ],
    "H&S Documented System": [
      { id: "3.1", title: "3.1 The organisation has a fully documented health and safety management system which includes the management policy and procedures and all associated records appropriate for their scope of work." },
      { id: "3.2", title: "3.2 The organisation has specific procedures for the selection, management, and performance of our suppliers from a health and safety perspective." },
      { id: "3.3", title: "3.3 The organisation has specific procedures which covers any high risk activities which they undertake, including PUWER & LOLER regulatory requirements." },
      { id: "3.4", title: "3.4 The organisation has an emergency plan & a business continuity plan for all their sites." },
      { id: "3.5", title: "3.5 The organisation has specific procedures for the identification of all hazards supported by a fully functioning risk assessment process." },
      { id: "3.6", title: "3.6 The organisation has specific permit to work procedures for the management of higher risk work." },
      { id: "3.7", title: "3.7 The organisation has up to date fire risk assessments for all of their business locations." },
      { id: "3.8", title: "3.8 The organisation has specific procedures for all vehicles, plant & equipment including pre-start checks." },
      { id: "3.9", title: "3.9 The organisation has specific procedures and arrangements in place for employee welfare facilities." },
      { id: "3.10", title: "3.10 The organisation has a mechanism for document storage, management and review which allows appropriate access to all employees to the correct revision status for each document." }
    ],
    "H&S Meetings": [
      { id: "4.1", title: "4.1 The organisation has a health and safety management meeting at least once per quarter." },
      { id: "4.2", title: "4.2 The organisation has an appropriate agenda for the health and safety management meeting." },
      { id: "4.3", title: "4.3 The organisation's health and safety management meetings are chaired by an appropriate competent person." },
      { id: "4.4", title: "4.4 Minutes and actions are recorded at each of the health and safety management meetings." },
      { id: "4.5", title: "4.5 An action log and tracker are used to progress actions arising from the health and safety management meeting." },
      { id: "4.6", title: "4.6 The organisation reviews its health and safety performance measures at each meeting." },
      { id: "4.7", title: "4.7 The organisation reviews all incidents arising and actions taken relative to incidents at each health and safety management meeting." },
      { id: "4.8", title: "4.8 The organisation discusses improvements and new initiatives relating to health and safety at each health and safety management meeting." },
      { id: "4.9", title: "4.9 The organisation discusses any health and safety audits and inspections which are either completed or planned at each health and safety management meeting." },
      { id: "4.10", title: "4.10 The organisation reviews any regulatory/client/customer related health and safety concerns at each health and safety management meeting." }
    ],
    "H&S Performance Measurement": [
      { id: "5.1", title: "5.1 The organisation has a robust system for the recording, collation and analysis of their health and safety performance measurement." },
      { id: "5.2", title: "5.2 The organisation measures lagging indicators." },
      { id: "5.3", title: "5.3 The organisation measures leading indicators." },
      { id: "5.4", title: "5.4 The organisation measures health and safety training plan progress." },
      { id: "5.5", title: "5.5 The organisation measures health and safety performance of their supply chain where this impacts on the delivery of their organisation." },
      { id: "5.6", title: "5.6 The organisation has arrangements in place for the audit and inspection of their operations in practice and these form part of their measurement system." },
      { id: "5.7", title: "5.7 The organisation measures and analyses all their incidents as part of their performance measurement system – lagging indicators in (5.2)." },
      { id: "5.8", title: "5.8 The organisation measures their health and safety improvement action plans to ensure on time effective completion." },
      { id: "5.9", title: "5.9 The organisation uses charts, diagrams and tables to illustrate their health and safety performance to enable them to identify trends, outliers and other issues." },
      { id: "5.10", title: "5.10 The organisation has a robust method for analysing their health and safety performance data which can then be converted to actionable information and form part of their improvement planning process for health and safety." }
    ],
    "H&S Committee & Representatives": [
      { id: "6.1", title: "6.1 The organisation consults & engages with their employees on all matters relating to health and safety." },
      { id: "6.2", title: "6.2 The organisation has a procedure to allow the reporting of all health and safety related events both positive and negative." },
      { id: "6.3", title: "6.3 The organisation has a fully functioning health and safety committee which is well represented by our employee base." },
      { id: "6,4", title: "6.4 The organisation has designated health and safety representatives and/or safety champions." },
      { id: "6.5", title: "6.5 The organisation's health and safety committee review their health and safety competence requirements." },
      { id: "6.6", title: "6.6 The organisation's health and safety committee review their supply chain health and safety and quality issues." },
      { id: "6.7", title: "6.7 The organisation's health and safety committee recommend and review health and safety improvements." },
      { id: "6.8", title: "6.8 The organisation's health and safety representatives/safety champions carry out inspections." },
      { id: "6.9", title: "6.9 The organisation's health and safety committee review and comment on their H&S performance KPI’s." },
      { id: "6.10", title: "6.10 The organisation's health and safety committee are an approachable point of contact for all their employees to discuss H&S issues and concerns." }
    ],
    "H&S Incident Investigation Process": [
      { id: "7.1", title: "7.1 The organisation has developed procedure for incident investigation which they apply to all incidents." },
      { id: "7.2", title: "7.2 The organisation's procedure uses tools and techniques to enable them to understand immediate, root and underlying causes of incidents." },
      { id: "7.3", title: "7.3 The organisation involves all parties related to the incident in the investigation process." },
      { id: "7.4", title: "7.4 The organisation's incident response process includes initial response requirements to any incident including site shutdown or other initial mitigation steps." },
      { id: "7.5", title: "7.5 The organisation prepares and plans their incident investigations." },
      { id: "7.6", title: "7.6 The organisation gathers information including taking witness statements, photographs or videos from site, carrying out interviews etc to ensure they have a good all-round picture of the incident." },
      { id: "7.7", title: "7.7 The organisation reviews any regulatory reporting requirements arising from any incident and ensures that these are followed up diligently as required by the regulator." },
      { id: "7.8", title: "7.8 The organisation follows up each incident investigation with improvement plans." },
      { id: "7.9", title: "7.9 The organisation follows up any incident investigation as appropriate with HR where there may be disciplinary implications." },
      { id: "7.10", title: "7.10 The organisation communicates the incident and its findings through a safety alert or equivalent to all staff." }
    ],
    "H&S Incident Reporting Process": [
      { id: "8.1", title: "8.1 The organisation has a procedure for all their staff to report health and safety incidents promptly." },
      { id: "8.2", title: "8.2 The organisation has protocols in place for all their staff to report health and safety ‘events’ which may prevent incidents in future. This includes hazard identification, near misses, positive safety actions etc." },
      { id: "8.3", title: "8.3 The organisation explains to all their staff periodically what an ‘incident’ or health and safety ‘event’ is, the importance of reporting these and how to report them." },
      { id: "8.4", title: "8.4 The organisation investigates and/or reviews all incidents and events reported as appropriate." },
      { id: "8.5", title: "8.5 The organisation keeps a record of all incidents and events reported and these are stored appropriately." },
      { id: "8.6", title: "8.6 The organisation measures incidents and events reported as part of their health and safety performance measurement system." },
      { id: "8.7", title: "8.7 The organisation learns from incidents and events reported and these form part of its health and safety improvement plan." },
      { id: "8.8", title: "8.8 The organisation communicates key health and safety events to all staff as appropriate." },
      { id: "8.9", title: "8.9 The organisation applies a just and fair approach to the follow up to all incidents and events reported." },
      { id: "8.10", title: "8.10 The organisation understands the importance of all staff having free and unencumbered access to reporting health and safety incidents and events." }
    ],
    "H&S Training Plan": [
      { id: "9.1", title: "9.1 The organisation has a training plan for all their staff." },
      { id: "9.2", title: "9.2 The organisation undertakes a training needs analysis for their staff which takes into account their job role and any health and safety training that is necessary to fulfil the role safely and in compliance with regulations." },
      { id: "9.3", title: "9.3 The organisation has a system for checking certification prior to new employees commencing work within their company." },
      { id: "9.4", title: "9.4 The organisation has a health and safety induction process for all new starts within the company." },
      { id: "9.5", title: "9.5 The organisation has a health and safety development training plan for specific staff to support enhanced health and safety competence." },
      { id: "9.6", title: "9.6 The organisation holds health and safety ‘stand-down’ days to promote specific health and safety learning." },
      { id: "9.7", title: "9.7 The organisation puts out ‘safety bulletins’ or equivalent short learning briefings when they need to alert their staff or raise awareness of health and safety issues." },
      { id: "9.8", title: "9.8 The organisation's staff are subject to annual induction refresher training." },
      { id: "9.9", title: "9.9 The organisation has a schedule of toolbox talks and safety briefings which is followed." },
      { id: "9.10", title: "9.10 The organisation has an 'appointed' person responsible for the oversight of the training plan." }
    ],
    "Risk Management Process": [
      { id: "10.1", title: "10.1 The organisation has a business wide risk management process which it reviews on an annual basis the risks and opportunities facing the organisation." },
      { id: "10.2", title: "10.2 The organisation has a system for identifying operational hazards, assessing risks and deciding how they can be eliminated or controlled as part of their risk assessment and method statement procedures." },
      { id: "10.3", title: "10.3 The organisation involves the workforce in preparing & undertaking risk assessments, preparing safety-related rules and procedures, investigating incidents and problem solving." },
      { id: "10.4", title: "10.4 The organisation's incident and events reporting procedures support the identification of risks and the management & mitigation of these new risks." },
      { id: "10.5", title: "10.5 The organisation has a system for reviewing and updating their risk assessments." },
      { id: "10.6", title: "10.6 The organisation has a procedure for dynamic and/or point of work risk assessments, which provides a means of hazard identification and risk management just prior to commencing tasks allowing for new & emerging hazards to be managed more effectively." },
      { id: "10.7", title: "10.7 The organisation has an emergency plan that covers all our workplace locations." },
      { id: "10.8", title: "10.8 The organisation has a business continuity plan." },
      { id: "10.9", title: "10.9 The organisation has well developed health and safety 'principles', “life-saving or golden rules”." },
      { id: "10.10", title: "10.10 The organisation trains appropriate staff on how to undertake risk assessments." }
    ],
    "H&S Audit & Inspection Process": [
      { id: "11.1", title: "11.1 The organisation has process for undertaking health and safety audits – these audits focus on their health and safety management system and supporting documents to ensure fitness for purpose and compliance with regulations." },
      { id: "11.2", title: "11.2 The organisation has a process for undertaking health and safety inspections – these inspections focus on their health and safety practice within all their operations." },
      { id: "11.3", title: "11.3 The organisation has competent persons employed to carry out their health and safety audits." },
      { id: "11.4", title: "11.4 The organisation has competent persons employed to carry out their health and safety inspections." },
      { id: "11.5", title: "11.5 The organisation records and measures the results from their health and safety inspections and these feature as part of the overall health and safety performance measurement system." },
      { id: "11.6", title: "11.6 The organisation utilises the results of all their health and safety audits to inform the health and safety improvement plan." },
      { id: "11.7", title: "11.7 The organisation is ISO certified for ISO45001 and uses the feedback from audits for learning and improvement." },
      { id: "11.8", title: "11.8 The organisation is accredited by appropriate bodies for all or part of their health and safety management systems." },
      { id: "11.9", title: "11.9 The organisation plans for all internal and external audits." },
      { id: "11.10", title: "11.10 The organisation actively benchmarks its progress on both internal and external audits." }
    ],
    "H&S Improvement Planning": [
      { id: "12.1", title: "12.1 The organisation has well defined health and safety mission, vision, and goals." },
      { id: "12.2", title: "12.2 The organisation has a health and safety improvement plan set out over time to meet the mission, vision, and goals." },
      { id: "12.3", title: "12.3 The organisation reviews their health and safety improvement plan progress at regular health and safety management meetings." },
      { id: "12.4", title: "12.4 The organisation has a competent responsible person who manages the oversight, administration and reporting of the health and safety improvement plan." },
      { id: "12.5", title: "12.5 Progress of the organisation's health and safety improvement plan is reported as a part of their overall health and safety performance measurement system." },
      { id: "12.6", title: "12.6 The outcomes of incident investigations and events reporting are where appropriate added to the health and safety improvement plan." },
      { id: "12.7", title: "12.7 All elements of the health and safety improvement plan have an owner, a start date, and an end date." },
      { id: "12.8", title: "12.8 The health and safety improvement plans are reviewed and communicated regularly to all staff." },
      { id: "12.9", title: "12.9 Health & Safety improvements are followed up to check for effectiveness in practice." },
      { id: "12.10", title: "12.10 The organisation views health and safety improvement as an investment." }
    ]
  };
  