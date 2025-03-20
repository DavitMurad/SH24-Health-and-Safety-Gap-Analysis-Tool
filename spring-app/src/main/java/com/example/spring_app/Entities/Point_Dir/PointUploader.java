package com.example.spring_app.Entities.Point_Dir;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;

import jakarta.annotation.PostConstruct;
import jakarta.transaction.Transactional;

@Component
public class PointUploader {

        private final CategoryRepository categoryRepository;
        private final PointRepository pointRepository;

        @Autowired
        public PointUploader(CategoryRepository categoryRepository, PointRepository pointRepository) {
                this.categoryRepository = categoryRepository;
                this.pointRepository = pointRepository;
        }

        @PostConstruct // ✅ Runs after the application starts
        @Transactional
        public void seedDatabase() {
                // if (categoryRepository.count() > 0) {
                // System.out.println("✅ Categories already exist. Skipping seeding.");
                // return;
                // }

                if (pointRepository.count() > 0) {
                        System.out.println("✅ Points already exist. Skipping seeding.");
                        return;
                }

                System.out.println("🚀 Seeding Categories and Points...");

                Map<String, List<Point>> categoryPoints = new LinkedHashMap<>();
                categoryPoints.put("H&S Policy", List.of(
                                new Point("1.1",
                                                "1.1 The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees."),
                                new Point("1.2",
                                                "1.2 The organisation understands its responsibilities for H&S towards employees, customers, visitors and members of the public."),
                                new Point("1.3",
                                                "1.3 The organisation regards the health and safety of employees as an important business objective."),
                                new Point("1.4",
                                                "1.4 The organisation is committed to continuous improvement in health and safety."),
                                new Point("1.5",
                                                "1.5 A named Director or Senior Manager is given overall responsibility for implementing & reviewing the policy."),
                                new Point("1.6",
                                                "1.6 The organisation commits to ensuring that all employees are competent to do their jobs safely."),
                                new Point("1.7",
                                                "1.7 Employees and safety representatives are encouraged to be involved in the health and safety effort."),
                                new Point("1.8",
                                                "1.8 Key persons responsible for health and safety are detailed in the policy documentation."),
                                new Point("1.9",
                                                "1.9 The arrangements for managing health and safety in practice are documented in a management system."),
                                new Point("1.10",
                                                "1.10 The organisation reviews its health and safety policy regularly and can demonstrate this.")));

                categoryPoints.put("H&S Management", List.of(
                                new Point("2.1",
                                                "2.1 The organisation has identified competent persons responsible for health and safety advisory roles (including consultants)"),
                                new Point("2.2",
                                                "2.2 The organisational responsibilities for all aspects of health and safety have been defined and allocated to our managers, supervisors, and team leaders, this is set out in a written document/accountability chart."),
                                new Point("2.3",
                                                "2.3 The organisation has a clear system and process for the identification and management of all workplace hazards and the development of appropriate risk assessments."),
                                new Point("2.4",
                                                "2.4 The organisation provides clear information to people working on our sites about the hazards and risks and about the risk control measures and safe systems of work which are all easily accessible in the relevant work areas."),
                                new Point("2.5",
                                                "2.5 The organisation has a clear process for the management of our suppliers, and we provide information to persons working on behalf of the organisation (i.e. contractors, visiting drivers) regarding site hazards and risks and about the control measures in place to protect them."),
                                new Point("2.6",
                                                "2.6 The organisation discusses health and safety regularly at a specific health and safety meeting & health and safety is on the agenda of board/senior executive meetings, management meetings and briefings."),
                                new Point("2.7",
                                                "2.7 The organisation has a process for all employees and suppliers to be able to report any incidents, events and observations in a fair and approachable way."),
                                new Point("2.8",
                                                "2.8 The organisation has a robust incident investigation procedure which we use following all incidents to identify immediate, root and underlying causes."),
                                new Point("2.9",
                                                "2.9 The organisation has a robust system for measuring our safety performance using leading and lagging indicators."),
                                new Point("2.10",
                                                "2.10 The organisation has robust audit and inspection processes in place which help us determine our level of compliance from both a system and operational perspective.")));

                categoryPoints.put(
                                "H&S Documented System", List.of(
                                                new Point("3.1",
                                                                "3.1 The organisation has a fully documented health and safety management system which includes the management policy and procedures and all associated records appropriate for their scope of work."),
                                                new Point("3.2",
                                                                "3.2 The organisation has specific procedures for the selection, management, and performance of our suppliers from a health and safety perspective."),
                                                new Point("3.3",
                                                                "3.3 The organisation has specific procedures which covers any high risk activities which they undertake, including PUWER & LOLER regulatory requirements."),
                                                new Point("3.4",
                                                                "3.4 The organisation has an emergency plan & a business continuity plan for all their sites."),
                                                new Point("3.5",
                                                                "3.5 The organisation has specific procedures for the identification of all hazards supported by a fully functioning risk assessment process."),
                                                new Point("3.6",
                                                                "3.6 The organisation has specific permit to work procedures for the management of higher risk work."),
                                                new Point("3.7",
                                                                "3.7 The organisation has up to date fire risk assessments for all of their business locations."),
                                                new Point("3.8",
                                                                "3.8 The organisation has specific procedures for all vehicles, plant & equipment including pre-start checks."),
                                                new Point("3.9",
                                                                "3.9 The organisation has specific procedures and arrangements in place for employee welfare facilities."),
                                                new Point("3.10",
                                                                "3.10 The organisation has a mechanism for document storage, management and review which allows appropriate access to all employees to the correct revision status for each document.")));

                categoryPoints.put(
                                "H&S Meetings", List.of(
                                                new Point("4.1",
                                                                "4.1 The organisation has a health and safety management meeting at least once per quarter."),
                                                new Point("4.2",
                                                                "4.2 The organisation has an appropriate agenda for the health and safety management meeting."),
                                                new Point("4.3",
                                                                "4.3 The organisation's health and safety management meetings are chaired by an appropriate competent person."),
                                                new Point("4.4",
                                                                "4.4 Minutes and actions are recorded at each of the health and safety management meetings."),
                                                new Point("4.5",
                                                                "4.5 An action log and tracker are used to progress actions arising from the health and safety management meeting."),
                                                new Point("4.6",
                                                                "4.6 The organisation reviews its health and safety performance measures at each meeting."),
                                                new Point("4.7",
                                                                "4.7 The organisation reviews all incidents arising and actions taken relative to incidents at each health and safety management meeting."),
                                                new Point("4.8",
                                                                "4.8 The organisation discusses improvements and new initiatives relating to health and safety at each health and safety management meeting."),
                                                new Point("4.9",
                                                                "4.9 The organisation discusses any health and safety audits and inspections which are either completed or planned at each health and safety management meeting."),
                                                new Point("4.10",
                                                                "4.10 The organisation reviews any regulatory/client/customer related health and safety concerns at each health and safety management meeting.")));

                categoryPoints.put("H&S Performance Measurement", List.of(
                                new Point("5.1",
                                                "5.1 The organisation has a robust system for the recording, collation and analysis of their health and safety performance measurement."),
                                new Point("5.2",
                                                "5.2 The organisation measures lagging indicators."),
                                new Point("5.3",
                                                "5.3 The organisation measures leading indicators."),
                                new Point("5.4",
                                                "5.4 The organisation measures health and safety training plan progress."),
                                new Point("5.5",
                                                "5.5 The organisation measures health and safety performance of their supply chain where this impacts on the delivery of their organisation."),
                                new Point("5.6",
                                                "5.6 The organisation has arrangements in place for the audit and inspection of their operations in practice and these form part of their measurement system."),
                                new Point("5.7",
                                                "5.7 The organisation measures and analyses all their incidents as part of their performance measurement system – lagging indicators in (5.2)."),
                                new Point("5.8",
                                                "5.8 The organisation measures their health and safety improvement action plans to ensure on time effective completion."),
                                new Point("5.9",
                                                "5.9 The organisation uses charts, diagrams and tables to illustrate their health and safety performance to enable them to identify trends, outliers and other issues."),
                                new Point("5.10",
                                                "5.10 The organisation has a robust method for analysing their health and safety performance data which can then be converted to actionable information and form part of their improvement planning process for health and safety.")));

                categoryPoints.put(
                                "H&S Committee & Representatives", List.of(
                                                new Point("6.1",
                                                                "6.1 The organisation consults & engages with their employees on all matters relating to health and safety."),
                                                new Point("6.2",
                                                                "6.2 The organisation has a procedure to allow the reporting of all health and safety related events both positive and negative."),
                                                new Point("6.3",
                                                                "6.3 The organisation has a fully functioning health and safety committee which is well represented by our employee base."),
                                                new Point("6.4",
                                                                "6.4 The organisation has designated health and safety representatives and/or safety champions."),
                                                new Point("6.5",
                                                                "6.5 The organisation's health and safety committee review their health and safety competence requirements."),
                                                new Point("6.6",
                                                                "6.6 The organisation's health and safety committee review their supply chain health and safety and quality issues."),
                                                new Point("6.7",
                                                                "6.7 The organisation's health and safety committee recommend and review health and safety improvements."),
                                                new Point("6.8",
                                                                "6.8 The organisation's health and safety representatives/safety champions carry out inspections."),
                                                new Point("6.9",
                                                                "6.9 The organisation's health and safety committee review and comment on their H&S performance KPI's."),
                                                new Point("6.10",
                                                                "6.10 The organisation's health and safety committee are an approachable point of contact for all their employees to discuss H&S issues and concerns.")));

                categoryPoints.put("H&S Incident Investigation Process", List.of(
                                new Point("7.1",
                                                "7.1 The organisation has developed procedure for incident investigation which they apply to all incidents."),
                                new Point("7.2",
                                                "7.2 The organisation's procedure uses tools and techniques to enable them to understand immediate, root and underlying causes of incidents."),
                                new Point("7.3",
                                                "7.3 The organisation involves all parties related to the incident in the investigation process."),
                                new Point("7.4",
                                                "7.4 The organisation's incident response process includes initial response requirements to any incident including site shutdown or other initial mitigation steps."),
                                new Point("7.5",
                                                "7.5 The organisation prepares and plans their incident investigations."),
                                new Point("7.6",
                                                "7.6 The organisation gathers information including taking witness statements, photographs or videos from site, carrying out interviews etc to ensure they have a good all-round picture of the incident."),
                                new Point("7.7",
                                                "7.7 The organisation reviews any regulatory reporting requirements arising from any incident and ensures that these are followed up diligently as required by the regulator."),
                                new Point("7.8",
                                                "7.8 The organisation follows up each incident investigation with improvement plans."),
                                new Point("7.9",
                                                "7.9 The organisation follows up any incident investigation as appropriate with HR where there may be disciplinary implications."),
                                new Point("7.10",
                                                "7.10 The organisation communicates the incident and its findings through a safety alert or equivalent to all staff.")));

                categoryPoints.put(
                                "H&S Incident Reporting Process", List.of(
                                                new Point("8.1",
                                                                "8.1 The organisation has a procedure for all their staff to report health and safety incidents promptly."),
                                                new Point("8.2",
                                                                "8.2 The organisation has protocols in place for all their staff to report health and safety 'events' which may prevent incidents in future. This includes hazard identification, near misses, positive safety actions etc."),
                                                new Point("8.3",
                                                                "8.3 The organisation explains to all their staff periodically what an 'incident' or health and safety 'event' is, the importance of reporting these and how to report them."),
                                                new Point("8.4",
                                                                "8.4 The organisation investigates and/or reviews all incidents and events reported as appropriate."),
                                                new Point("8.5",
                                                                "8.5 The organisation keeps a record of all incidents and events reported and these are stored appropriately."),
                                                new Point("8.6",
                                                                "8.6 The organisation measures incidents and events reported as part of their health and safety performance measurement system."),
                                                new Point("8.7",
                                                                "8.7 The organisation learns from incidents and events reported and these form part of its health and safety improvement plan."),
                                                new Point("8.8",
                                                                "8.8 The organisation communicates key health and safety events to all staff as appropriate."),
                                                new Point("8.9",
                                                                "8.9 The organisation applies a just and fair approach to the follow up to all incidents and events reported."),
                                                new Point("8.10",
                                                                "8.10 The organisation understands the importance of all staff having free and unencumbered access to reporting health and safety incidents and events.")));

                categoryPoints.put("H&S Training Plan", List.of(
                                new Point("9.1",
                                                "9.1 The organisation has a training plan for all their staff."),
                                new Point("9.2",
                                                "9.2 The organisation undertakes a training needs analysis for their staff which takes into account their job role and any health and safety training that is necessary to fulfil the role safely and in compliance with regulations."),
                                new Point("9.3",
                                                "9.3 The organisation has a system for checking certification prior to new employees commencing work within their company."),
                                new Point("9.4",
                                                "9.4 The organisation has a health and safety induction process for all new starts within the company."),
                                new Point("9.5",
                                                "9.5 The organisation has a health and safety development training plan for specific staff to support enhanced health and safety competence."),
                                new Point("9.6",
                                                "9.6 The organisation holds health and safety 'stand-down' days to promote specific health and safety learning."),
                                new Point("9.7",
                                                "9.7 The organisation puts out 'safety bulletins' or equivalent short learning briefings when they need to alert their staff or raise awareness of health and safety issues."),
                                new Point("9.8",
                                                "9.8 The organisation's staff are subject to annual induction refresher training."),
                                new Point("9.9",
                                                "9.9 The organisation has a schedule of toolbox talks and safety briefings which is followed."),
                                new Point("9.10",
                                                "9.10 The organisation has an 'appointed' person responsible for the oversight of the training plan.")));

                categoryPoints.put("H&S Risk Management Process", List.of(
                                new Point("10.1",
                                                "10.1 The organisation has a business wide risk management process which it reviews on an annual basis the risks and opportunities facing the organisation."),
                                new Point("10.2",
                                                "10.2 The organisation has a system for identifying operational hazards, assessing risks and deciding how they can be eliminated or controlled as part of their risk assessment and method statement procedures."),
                                new Point("10.3",
                                                "10.3 The organisation involves the workforce in preparing & undertaking risk assessments, preparing safety-related rules and procedures, investigating incidents and problem solving."),
                                new Point("10.4",
                                                "10.4 The organisation's incident and events reporting procedures support the identification of risks and the management & mitigation of these new risks."),
                                new Point("10.5",
                                                "10.5 The organisation has a system for reviewing and updating their risk assessments."),
                                new Point("10.6",
                                                "10.6 The organisation has a procedure for dynamic and/or point of work risk assessments."),
                                new Point("10.7",
                                                "10.7 The organisation reviews and monitors their risk control systems and safe working methods."),
                                new Point("10.8",
                                                "10.8 The organisation has a system for escalating health and safety risks within the organisation."),
                                new Point("10.9",
                                                "10.9 The organisation has a system for identifying foreseeable emergency situations, and provide emergency plans to minimise health and safety risks."),
                                new Point("10.10",
                                                "10.10 The organisation tests their emergency plans periodically.")));

                // Replaced "Contractor Management" with "H&S Audit & Inspection Process"
                categoryPoints.put("H&S Audit & Inspection Process", List.of(
                                new Point("11.1",
                                                "11.1 The organisation has process for undertaking health and safety audits – these audits focus on their health and safety management system and supporting documents to ensure fitness for purpose and compliance with regulations."),
                                new Point("11.2",
                                                "11.2 The organisation has a process for undertaking health and safety inspections – these inspections focus on their health and safety practice within all their operations."),
                                new Point("11.3",
                                                "11.3 The organisation has competent persons employed to carry out their health and safety audits."),
                                new Point("11.4",
                                                "11.4 The organisation has competent persons employed to carry out their health and safety inspections."),
                                new Point("11.5",
                                                "11.5 The organisation records and measures the results from their health and safety inspections and these feature as part of the overall health and safety performance measurement system."),
                                new Point("11.6",
                                                "11.6 The organisation utilises the results of all their health and safety audits to inform the health and safety improvement plan."),
                                new Point("11.7",
                                                "11.7 The organisation is ISO certified for ISO45001 and uses the feedback from audits for learning and improvement."),
                                new Point("11.8",
                                                "11.8 The organisation is accredited by appropriate bodies for all or part of their health and safety management systems."),
                                new Point("11.9",
                                                "11.9 The organisation plans for all internal and external audits."),
                                new Point("11.10",
                                                "11.10 The organisation actively benchmarks its progress on both internal and external audits.")));

                // Replaced "Occupational Health" with "H&S Improvement Planning"
                categoryPoints.put("H&S Improvement Planning", List.of(
                                new Point("12.1",
                                                "12.1 The organisation has well defined health and safety mission, vision, and goals."),
                                new Point("12.2",
                                                "12.2 The organisation has a health and safety improvement plan set out over time to meet the mission, vision, and goals."),
                                new Point("12.3",
                                                "12.3 The organisation reviews their health and safety improvement plan progress at regular health and safety management meetings."),
                                new Point("12.4",
                                                "12.4 The organisation has a competent responsible person who manages the oversight, administration and reporting of the health and safety improvement plan."),
                                new Point("12.5",
                                                "12.5 Progress of the organisation's health and safety improvement plan is reported as a part of their overall health and safety performance measurement system."),
                                new Point("12.6",
                                                "12.6 The outcomes of incident investigations and events reporting are where appropriate added to the health and safety improvement plan."),
                                new Point("12.7",
                                                "12.7 All elements of the health and safety improvement plan have an owner, a start date, and an end date."),
                                new Point("12.8",
                                                "12.8 The health and safety improvement plans are reviewed and communicated regularly to all staff."),
                                new Point("12.9",
                                                "12.9 Health & Safety improvements are followed up to check for effectiveness in practice."),
                                new Point("12.10",
                                                "12.10 The organisation views health and safety improvement as an investment.")));

                if (categoryRepository.count() == 0) {
                        for (Map.Entry<String, List<Point>> entry : categoryPoints.entrySet()) {
                                String categoryName = entry.getKey();
                                List<Point> points = entry.getValue();

                                System.out.println("🔹 Processing Category: " + categoryName);
                                System.out.println("🔹 Total Points in Category: " + points.size());

                                Category category = new Category(categoryName);
                                category = categoryRepository.save(category);

                                // Save all points under this category
                                for (Point pointData : points) {
                                        System.out.println("   ↳ Adding Point: " + pointData.getTitle());
                                        Point point = new Point(pointData.getTitle(), category);
                                        pointRepository.save(point);
                                }

                                System.out.println("✅ Added category: " + categoryName);
                        }

                        System.out.println("✅ Database seeding completed!");
                }
        }
}