import React from 'react';
import { 
  MapPin, Phone, Mail, Linkedin, Calendar, 
  Briefcase, GraduationCap, Award, Heart, 
  CheckCircle2, User, Target, Printer, Code,
  Languages, Bike
} from 'lucide-react';

const SectionHeading = ({ icon: Icon, title }) => (
  <div className="flex items-center space-x-2 mb-4 border-b-2 border-slate-200 pb-2">
    <Icon className="w-6 h-6 text-blue-700" />
    <h2 className="text-xl font-bold text-slate-800 uppercase tracking-wider">{title}</h2>
  </div>
);

const ExperienceItem = ({ title, company, date, bullets }) => (
  <div className="mb-6">
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      <span className="text-sm font-medium text-blue-700 whitespace-nowrap sm:ml-4">{date}</span>
    </div>
    <div className="text-md font-semibold text-slate-600 mb-2">{company}</div>
    <ul className="list-none space-y-1">
      {bullets.map((bullet, idx) => (
        <li key={idx} className="flex items-start text-sm text-slate-600">
          <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </div>
);

const EducationItem = ({ degree, institution, date }) => (
  <div className="mb-4">
    <h3 className="text-sm font-bold text-slate-800 leading-tight">{degree}</h3>
    <div className="text-sm text-slate-600">{institution}</div>
    {date && <div className="text-xs font-medium text-blue-700 mt-0.5">{date}</div>}
  </div>
);

export default function App() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 print:bg-white print:py-0 print:px-0 font-sans">
      
      {/* Floating Print Button */}
      <div className="max-w-5xl mx-auto mb-4 flex justify-end print:hidden">
        <button 
          onClick={handlePrint}
          className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg shadow-md transition-colors"
        >
          <Printer className="w-5 h-5" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* CV Container */}
      <div className="max-w-5xl mx-auto bg-white shadow-2xl print:shadow-none overflow-hidden">
        
        {/* Header */}
        <header className="bg-blue-900 text-white py-10 px-8 sm:px-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
            Hacene Hammani
          </h1>
          <h2 className="text-xl sm:text-2xl font-medium text-blue-200 mb-6">
            Human Resources Specialist
          </h2>
          
          <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm sm:text-base font-light">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-blue-300" />
              <span>Oran, Algeria</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-blue-300" />
              <span>0792445515</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-blue-300" />
              <span>hacene4731@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Linkedin className="w-4 h-4 text-blue-300" />
              <span>linkedin.com/in/hammanihacene</span>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="flex flex-col md:flex-row">
          
          {/* Left Column (Sidebar) */}
          <div className="md:w-1/3 bg-slate-50 p-8 sm:p-12 border-r border-slate-100">
            
            {/* Personal Info */}
            <div className="mb-10">
              <SectionHeading icon={User} title="Personal Info" />
              <ul className="space-y-3 text-sm text-slate-600">
                <li><span className="font-semibold text-slate-800 block">Date of Birth:</span> January 4, 2003 – Ghardaia</li>
                <li><span className="font-semibold text-slate-800 block">Nationality:</span> Algerian</li>
                <li><span className="font-semibold text-slate-800 block">Driving License:</span> Category B</li>
              </ul>
            </div>

            {/* Education */}
            <div className="mb-10">
              <SectionHeading icon={GraduationCap} title="Education" />
              <EducationItem 
                degree="Master's Degree in Human Resources Management"
                institution="University of Oran 2 Mohamed Ben Ahmed"
                date="Expected 2026"
              />
              <EducationItem 
                degree="Bachelor's Degree in Business Administration"
                institution="University of Oran 2 Mohamed Ben Ahmed"
                date="2024"
              />
              <EducationItem 
                degree="Baccalaureate in Experimental Sciences"
                institution=""
                date="2021"
              />
            </div>

            {/* Skills */}
            <div className="mb-10">
              <SectionHeading icon={CheckCircle2} title="Core Skills" />
              <div className="flex flex-wrap gap-2">
                {[
                  "HR Management", "Payroll Admin", "Employee Relations", 
                  "Recruitment", "Job Analysis", "Performance Mgmt", 
                  "Strategic Planning", "Leadership", "Problem Solving"
                ].map(skill => (
                  <span key={skill} className="bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1.5 rounded-md shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Skills */}
            <div className="mb-10">
              <SectionHeading icon={Code} title="Software & Tech" />
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Microsoft Office Suite</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>ERP Systems</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Computer & Data Management</li>
              </ul>
            </div>

            {/* Languages */}
            <div className="mb-10">
              <SectionHeading icon={Languages} title="Languages" />
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-800">Arabic</span>
                    <span className="text-slate-500">Native</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-700 w-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-800">English</span>
                    <span className="text-slate-500">B2 (Upper Int.)</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 w-3/4"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-800">French</span>
                    <span className="text-slate-500">A2 (Basic)</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 w-1/4"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Main Content) */}
          <div className="md:w-2/3 p-8 sm:p-12">
            
            {/* Objective & Summary */}
            <div className="mb-10">
              <SectionHeading icon={Target} title="Career Objective" />
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Seeking to build and advance my professional career in Human Resources by applying my academic knowledge and practical experience to contribute to organizational performance and human capital development within a professional work environment. Committed to continuous learning, professional growth, and delivering meaningful value to the organization.
              </p>

              <SectionHeading icon={User} title="Professional Summary" />
              <p className="text-slate-600 text-sm leading-relaxed">
                Human Resources Specialist with a strong academic background and diverse practical experience in human resources, administration, and organizational operations. Gained hands-on experience through internships and professional training within leading organizations including Hyproc Shipping Company, Naftal, and Sonelgaz. Skilled in payroll administration, workforce planning, administrative process analysis, and employee relations. Possesses strong communication, leadership, and problem-solving abilities, with a strong interest in entrepreneurship, innovation, and project development.
              </p>
            </div>

            {/* Experience */}
            <div className="mb-10">
              <SectionHeading icon={Briefcase} title="Professional Experience" />
              
              <ExperienceItem 
                title="HR Management and Strategy Intern"
                company="Hyproc Shipping Company – Oran"
                date="Oct 2025 – May 2026"
                bullets={[
                  "Contributed to analyzing and improving HR processes and organizational structures.",
                  "Participated in workforce strategic planning initiatives.",
                  "Assisted in improving administrative and operational procedures."
                ]}
              />

              <ExperienceItem 
                title="Administrative Intern – Organizational Case Study"
                company="Naftal – Oran"
                date="Jun 2024 – Aug 2024"
                bullets={[
                  "Studied and analyzed administrative systems and documentation processes.",
                  "Evaluated organizational procedures and assisted in preparing administrative reports."
                ]}
              />

              <ExperienceItem 
                title="Payroll Administration Intern"
                company="Sonelgaz – Ouargla"
                date="Jan 2024 – Feb 2024"
                bullets={[
                  "Assisted in payroll processing and salary administration activities.",
                  "Supported employee administrative procedures and gained exposure to compensation and benefits systems."
                ]}
              />

              <ExperienceItem 
                title="Equipment & Security Systems Supervisor"
                company="AIVAR Company – Oran"
                date="2023 – 2024"
                bullets={[
                  "Supervised and monitored security equipment and surveillance systems.",
                  "Installed and operated CCTV systems and security devices.",
                  "Ensured equipment readiness and monitored maintenance operations."
                ]}
              />

              <ExperienceItem 
                title="Supervision and Business Operations"
                company="Commercial Activities and Industrial Workshops"
                date="Multi-year"
                bullets={[
                  "Managed day-to-day operations and supervised workflow activities.",
                  "Coordinated tasks among teams and monitored operational performance.",
                  "Contributed to service quality improvement and organizational efficiency."
                ]}
              />
            </div>

            {/* Training */}
            <div className="mb-10">
              <SectionHeading icon={Award} title="Training & Development" />
              
              <ExperienceItem 
                title="Entrepreneurship and Startup Development Program"
                company="University of Oran 2 Business Incubator"
                date="2026 (4 Months)"
                bullets={[
                  "Acquired skills in startup development and business model design.",
                  "Developed an innovative project: ERP System designed to improve organizational resource management.",
                  "Studied innovation concepts, project management, and entrepreneurship."
                ]}
              />

              <ExperienceItem 
                title="Career Guidance and Employment Training Program"
                company="National Employment Agency (ANEM)"
                date="15 Days"
                bullets={[
                  "Acquired knowledge of employment processes, labor market integration, and career development.",
                  "Developed skills in CV preparation, job search techniques, and interview preparation."
                ]}
              />
            </div>

            {/* Volunteer & Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <SectionHeading icon={Heart} title="Volunteer Activities" />
                <div className="mb-4">
                  <h3 className="text-sm font-bold text-slate-800">Member and Volunteer</h3>
                  <div className="text-sm font-medium text-blue-700 mb-2">Tadout Charity Association, Ghardaia</div>
                  <ul className="list-none space-y-1">
                    <li className="flex items-start text-xs text-slate-600">
                      <span className="mr-2 mt-1 w-1 h-1 bg-slate-400 rounded-full flex-shrink-0"></span>
                      Supported and implemented youth training programs.
                    </li>
                    <li className="flex items-start text-xs text-slate-600">
                      <span className="mr-2 mt-1 w-1 h-1 bg-slate-400 rounded-full flex-shrink-0"></span>
                      Participated in organizing social and volunteer activities.
                    </li>
                  </ul>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-sm font-bold text-slate-800">Administrative Assistant</h3>
                  <div className="text-sm font-medium text-blue-700 mb-2">Al-Ishraq Association (Jan - Mar 2022)</div>
                  <ul className="list-none space-y-1">
                    <li className="flex items-start text-xs text-slate-600">
                      <span className="mr-2 mt-1 w-1 h-1 bg-slate-400 rounded-full flex-shrink-0"></span>
                      Assisted in managing administrative activities.
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <SectionHeading icon={Bike} title="Certifications & Interests" />
                <ul className="space-y-2 text-sm text-slate-600 mb-6">
                  <li className="flex items-center"><Award className="w-4 h-4 mr-2 text-blue-500"/> Startup Certification (2026)</li>
                  <li className="flex items-center"><Award className="w-4 h-4 mr-2 text-blue-500"/> Innovative Project Cert. (2026)</li>
                  <li className="flex items-center"><Award className="w-4 h-4 mr-2 text-blue-500"/> ANEM Training Certificate</li>
                  <li className="flex items-center"><Award className="w-4 h-4 mr-2 text-blue-500"/> Cycling & Swimming Certs.</li>
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">Cycling</span>
                  <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">Swimming</span>
                  <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">Fitness</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}