import { useState } from "react";
import { Search } from "lucide-react";
import { callGemini } from "../services/gemini.js";

function CompanySearchPage() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const safeParse = (text) => {
    try {
      const cleaned = text.replace(/```json|```/g, "").trim();
      const start = cleaned.indexOf("{");
      const end = cleaned.lastIndexOf("}");
      return JSON.parse(cleaned.substring(start, end + 1));
    } catch {
      return null;
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    const prompt = `
Return ONLY JSON.

{
  "companies":[
    {
      "name":"",
      "description":"",
      "industry":"",
      "founded":"",
      "headquarters":"",
      "employees":"",
      "revenue":"",
      "sharePrice":"",
      "marketCap":"",
      "founder":"",
      "ceo":"",
      "photos":[],
      "topSkills":[],
      "culture":{
        "workLifeBalance":"",
        "workStress":"",
        "benefits":"",
        "workMode":""
      },
      "reviews":[{"rating":"","summary":""}],
      "interviewExperience":[{"role":"","difficulty":"","questions":[]}],
      "news":[{"title":"","summary":""}]
    }
  ],
  "jobs":[
    {
      "title":"",
      "company":"",
      "skills":[],
      "experience":"",
      "salary":"",
      "workMode":"",
      "requirements":[],
      "responsibilities":[],
      "applyLinks":{
        "linkedin":"",
        "naukri":"",
        "indeed":"",
        "companyWebsite":""
      }
    }
  ]
}

Search: ${query}
`;

    const res = await callGemini(prompt);
    const parsed = safeParse(res);
    setData(parsed);
  };

  const company = data?.companies?.[selectedIndex];

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* SEARCH */}
      <div className="max-w-5xl mx-auto flex gap-2 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-3 rounded-xl border"
          placeholder="Search..."
        />
        <button onClick={handleSearch} className="bg-blue-600 text-white px-6 rounded-xl">
          <Search size={18} />
        </button>
      </div>

      {data && (
        <div className="max-w-6xl mx-auto">

          {/* COMPANY SWITCH */}
          <div className="flex gap-2 mb-4 overflow-x-auto">
            {data.companies?.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedIndex(i)}
                className={`px-3 py-1 rounded ${
                  selectedIndex === i ? "bg-blue-600 text-white" : "bg-white"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* HEADER */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-6 rounded-xl">
            <h2 className="text-2xl font-bold">{company?.name}</h2>
            <p>{company?.description}</p>
          </div>

          {/* TABS */}
          <div className="flex gap-4 mt-6 border-b pb-2">
            {["overview","jobs","reviews","interviews","news","life","leadership"].map(tab=>(
              <button key={tab}
                onClick={()=>setActiveTab(tab)}
                className={activeTab===tab?"text-blue-600 font-bold":"text-gray-500"}>
                {tab}
              </button>
            ))}
          </div>

          {/* CONTENT */}
          <div className="mt-6 space-y-4">

            {/* OVERVIEW */}
            {activeTab==="overview" && (
              <Card title="Company Info">
                <p>Industry: {company?.industry}</p>
                <p>Founded: {company?.founded}</p>
                <p>HQ: {company?.headquarters}</p>
                <p>Employees: {company?.employees}</p>
              </Card>
            )}

            {/* JOBS (DETAILED) */}
            {activeTab==="jobs" && data.jobs?.map((job,i)=>(
              <Card key={i}>
                <h3 className="font-bold">{job.title}</h3>
                <p>{job.company}</p>
                <p>Experience: {job.experience}</p>
                <p>Salary: {job.salary}</p>
                <p>Mode: {job.workMode}</p>

                <div>
                  <b>Requirements:</b>
                  <ul>{job.requirements?.map((r,idx)=><li key={idx}>{r}</li>)}</ul>
                </div>

                <div>
                  <b>Responsibilities:</b>
                  <ul>{job.responsibilities?.map((r,idx)=><li key={idx}>{r}</li>)}</ul>
                </div>

                <div className="flex gap-2 mt-3">
                  {Object.entries(job.applyLinks||{}).map(([k,v])=>v&&(
                    <ApplyBtn key={k} link={v} label={k}/>
                  ))}
                </div>
              </Card>
            ))}

            {/* REVIEWS */}
            {activeTab==="reviews" && company?.reviews?.map((r,i)=>(
              <Card key={i}>
                ⭐ {r.rating}
                <p>{r.summary}</p>
              </Card>
            ))}

            {/* INTERVIEWS */}
            {activeTab==="interviews" && company?.interviewExperience?.map((iData,i)=>(
              <Card key={i}>
                <b>{iData.role}</b>
                <p>{iData.difficulty}</p>
              </Card>
            ))}

            {/* NEWS */}
            {activeTab==="news" && company?.news?.map((n,i)=>(
              <Card key={i}>
                <b>{n.title}</b>
                <p>{n.summary}</p>
              </Card>
            ))}

            {/* COMPANY LIFE */}
            {activeTab==="life" && (
              <Card title="Work Culture">
                <p>Work-Life: {company?.culture?.workLifeBalance}</p>
                <p>Stress: {company?.culture?.workStress}</p>
                <p>Benefits: {company?.culture?.benefits}</p>
                <p>Mode: {company?.culture?.workMode}</p>
              </Card>
            )}

            {/* LEADERSHIP */}
            {activeTab==="leadership" && (
              <Card title="Leadership">
                <p>Founder: {company?.founder}</p>
                <p>CEO: {company?.ceo}</p>

                <div className="flex gap-3 mt-3">
                  {company?.photos?.map((p,i)=>(
                    <img key={i} src={p} className="w-24 h-24 rounded object-cover"/>
                  ))}
                </div>
              </Card>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

/* COMPONENTS */
const Card = ({ title, children }) => (
  <div className="bg-white p-4 rounded-xl shadow">
    {title && <h3 className="font-bold mb-2">{title}</h3>}
    {children}
  </div>
);

const ApplyBtn = ({ link, label }) => (
  <button onClick={()=>window.open(link)} className="bg-green-600 text-white px-3 py-1 rounded">
    {label}
  </button>
);

export default CompanySearchPage;