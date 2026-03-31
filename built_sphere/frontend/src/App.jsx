import { useState, useEffect } from "react";
import axios from "axios";

const DEPARTMENTS = ['CSE','CSE(AI&ML)','ECE','EEE','IT','BSH'];
const WEEKS = ['23rd March to 28th March 2026','16th March to 21st March 2026','9th March to 14th March 2026','2nd March to 7th March 2026'];

const SECTIONS = [
  {key:'generalPoints',label:'1. General Points',fields:[{k:'point',l:'Point / Announcement',type:'text'}]},
  {key:'facultyJoined',label:'2. Faculty Joined / Relieved',fields:[{k:'name',l:'Faculty Name'},{k:'designation',l:'Designation'},{k:'joiningDate',l:'Date of Joining',type:'date'},{k:'relievingDate',l:'Date of Relieving',type:'date'}]},
  {key:'facultyAchievements',label:'3. Faculty Achievements',fields:[{k:'name',l:'Faculty Name'},{k:'achievement',l:'Achievement Details'},{k:'date',l:'Date',type:'date'}]},
  {key:'studentAchievements',label:'4. Student Achievements',fields:[{k:'name',l:'Student Name'},{k:'rollNo',l:'Roll No'},{k:'achievement',l:'Achievement Details'},{k:'date',l:'Date',type:'date'}]},
  {key:'departmentAchievements',label:'5. Department Achievements',fields:[{k:'details',l:'Achievement Details'},{k:'date',l:'Date',type:'date'}]},
  {key:'facultyEvents',label:'6. Faculty Events Conducted',fields:[{k:'eventName',l:'Event Name'},{k:'resourcePerson',l:'Resource Person'},{k:'coordinator',l:'Coordinator'},{k:'facultyCount',l:'No. of Faculty'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'studentEvents',label:'7. Student Events Conducted',fields:[{k:'eventName',l:'Event Name'},{k:'resourcePerson',l:'Resource Person'},{k:'coordinator',l:'Coordinator'},{k:'studentCount',l:'No. of Students'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'nonTechnicalEvents',label:'8. Non Technical Events',fields:[{k:'eventName',l:'Event Name'},{k:'resourcePerson',l:'Resource Person'},{k:'coordinator',l:'Coordinator'},{k:'studentCount',l:'No. of Students'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'industryVisits',label:'9. Industry / College Visits',fields:[{k:'industryName',l:'Industry / College Name'},{k:'coordinator',l:'Coordinator'},{k:'studentCount',l:'No. of Students'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'hackathons',label:'10. Hackathons / External Events',fields:[{k:'eventName',l:'Event Name'},{k:'conductedBy',l:'Conducted By'},{k:'mentor',l:'Mentor'},{k:'studentCount',l:'No. of Students'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'facultyFDP',label:'11. Faculty FDP / Certifications',fields:[{k:'facultyName',l:'Faculty Name'},{k:'workshopName',l:'Workshop / Certification'},{k:'organizedBy',l:'Organized By'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'facultyVisits',label:'12. Faculty Visits',fields:[{k:'facultyName',l:'Faculty Name'},{k:'location',l:'College / Industry Visited'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'}]},
  {key:'patents',label:'13. Patents Published',fields:[{k:'facultyName',l:'Faculty Name'},{k:'title',l:'Patent Title'},{k:'applicationNo',l:'Application No'},{k:'publicationDate',l:'Publication Date',type:'date'}]},
  {key:'vedicStudents',label:'14a. VEDIC Programs (Students)',fields:[{k:'programName',l:'Program Name'},{k:'studentCount',l:'No. of Students'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'},{k:'centre',l:'Centre (Hyd / Bangalore)'}]},
  {key:'vedicFaculty',label:'14b. VEDIC Programs (Faculty)',fields:[{k:'facultyName',l:'Faculty Name'},{k:'workshopName',l:'Workshop / FDP Name'},{k:'association',l:'In Association With'},{k:'fromDate',l:'From Date',type:'date'},{k:'toDate',l:'To Date',type:'date'},{k:'centre',l:'Centre (Hyd / Bangalore)'}]},
  {key:'placements',label:'15. Placements',fields:[{k:'company',l:'Company Name'},{k:'studentsPlaced',l:'No. of Students'},{k:'package',l:'Package (LPA)'}]},
  {key:'mous',label:'16. MoUs Signed',fields:[{k:'organization',l:'Organization'},{k:'signingDate',l:'Signing Date',type:'date'},{k:'validity',l:'Validity'},{k:'purpose',l:'Purpose'}]},
  {key:'skillDevelopment',label:'17. Skill Development',fields:[{k:'programName',l:'Program Name'},{k:'coordinator',l:'Coordinator'},{k:'topic',l:'Topic'},{k:'studentCount',l:'No. of Students'},{k:'sessions',l:'No. of Sessions'}]},
];

const fmt = (dateStr) => {
  if(!dateStr) return '-';
  const d = new Date(dateStr);
  if(isNaN(d)) return dateStr;
  return d.toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'});
};

export default function App() {
  const [view, setView] = useState('entry');
  const [dept, setDept] = useState(DEPARTMENTS[0]);
  const [week, setWeek] = useState(WEEKS[0]);
  const [activeSection, setActiveSection] = useState(0);
  const [form, setForm] = useState({});
  const [report, setReport] = useState(null);
  const [filterDept, setFilterDept] = useState('All');
  const [filterWeek, setFilterWeek] = useState(WEEKS[0]);
  const [filterFrom, setFilterFrom] = useState('');
  const [filterTo, setFilterTo] = useState('');
  const [filterMode, setFilterMode] = useState('week');
  const [allReports, setAllReports] = useState([]);

  useEffect(() => {
    if(view === 'entry') fetchReport();
  }, [dept, week, view]);

  useEffect(() => {
    if(view === 'filter') fetchAll();
  }, [view]);

  const fetchReport = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/report/${encodeURIComponent(week)}/${encodeURIComponent(dept)}`);
      setReport(res.data);
    } catch(e) { console.log(e); }
  };

  const fetchAll = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/report/all/${encodeURIComponent(filterWeek)}`);
      setAllReports(res.data);
    } catch(e) { console.log(e); }
  };

  const addEntry = async () => {
    const sec = SECTIONS[activeSection];
    try {
      await axios.post(`http://localhost:5000/api/report/${encodeURIComponent(week)}/${encodeURIComponent(dept)}/${sec.key}`, {...form, department: dept});
      setForm({});
      fetchReport();
    } catch(e) { console.log(e); }
  };

  const deleteEntry = async (index) => {
    const sec = SECTIONS[activeSection];
    try {
      await axios.delete(`http://localhost:5000/api/report/${encodeURIComponent(week)}/${encodeURIComponent(dept)}/${sec.key}/${index}`);
      fetchReport();
    } catch(e) { console.log(e); }
  };

  const sec = SECTIONS[activeSection];
  const entries = report?.sections?.[sec.key] || [];

  const getFilteredReports = () => {
    let reports = filterDept === 'All' ? allReports : allReports.filter(r => r.department === filterDept);
    return reports;
  };

  const inp = {width:'100%',padding:'7px 10px',borderRadius:6,border:'1px solid #ddd',boxSizing:'border-box',fontSize:13};
  const lbl = {fontSize:12,color:'#666',display:'block',marginBottom:4};
  const card = {background:'white',border:'1px solid #ddd',borderRadius:8,padding:16,marginBottom:16};

  return (
    <div style={{fontFamily:'Arial',maxWidth:1200,margin:'0 auto',padding:20,background:'#f4f6fb',minHeight:'100vh'}}>

      {/* Header */}
      <div style={{background:'#003366',color:'white',padding:'16px 20px',borderRadius:8,marginBottom:16,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:8}}>
        <div>
          <div style={{fontSize:17,fontWeight:'bold'}}>BVRIT Weekly Report System</div>
          <div style={{fontSize:12,opacity:.8}}>BuildSphere 2026 — Collaborative Data Entry</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          {[['entry','Data Entry'],['filter','Filter & View'],['dashboard','Dashboard']].map(([v,l])=>(
            <button key={v} onClick={()=>setView(v)} style={{padding:'7px 16px',borderRadius:6,border:'none',background:view===v?'white':'rgba(255,255,255,0.15)',color:view===v?'#003366':'white',cursor:'pointer',fontWeight:view===v?'bold':'normal',fontSize:13}}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* DATA ENTRY VIEW */}
      {view === 'entry' && (
        <div>
          <div style={card}>
            <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
              <div style={{flex:1,minWidth:160}}>
                <label style={lbl}>Department</label>
                <select value={dept} onChange={e=>setDept(e.target.value)} style={inp}>
                  {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
                </select>
              </div>
              <div style={{flex:2,minWidth:220}}>
                <label style={lbl}>Week</label>
                <select value={week} onChange={e=>setWeek(e.target.value)} style={inp}>
                  {WEEKS.map(w=><option key={w}>{w}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section buttons */}
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:16}}>
            {SECTIONS.map((s,i)=>{
              const hasData=(report?.sections?.[s.key]||[]).length>0;
              return(
                <button key={i} onClick={()=>{setActiveSection(i);setForm({});}} style={{padding:'5px 10px',borderRadius:6,border:'1px solid #ddd',background:activeSection===i?'#003366':hasData?'#e8f4e8':'white',color:activeSection===i?'white':hasData?'#2d7a2d':'#333',cursor:'pointer',fontSize:12,fontWeight:activeSection===i?'bold':'normal'}}>
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <div style={card}>
            <div style={{fontWeight:'bold',marginBottom:16,color:'#003366',fontSize:15,borderBottom:'2px solid #003366',paddingBottom:8}}>{sec.label}</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12,marginBottom:14}}>
              {sec.fields.map(f=>(
                <div key={f.k}>
                  <label style={lbl}>{f.l}</label>
                  <input
                    type={f.type||'text'}
                    value={form[f.k]||''}
                    onChange={e=>setForm({...form,[f.k]:e.target.value})}
                    placeholder={f.type==='date'?'':f.l}
                    style={inp}
                  />
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:8}}>
              <button onClick={addEntry} style={{padding:'8px 24px',background:'#003366',color:'white',border:'none',borderRadius:6,cursor:'pointer',fontWeight:'bold'}}>Add Entry</button>
              <button onClick={()=>setForm({})} style={{padding:'8px 16px',background:'#f5f5f5',border:'1px solid #ddd',borderRadius:6,cursor:'pointer'}}>Clear</button>
            </div>
          </div>

          {/* Entries table */}
          {entries.length > 0 && (
            <div style={card}>
              <div style={{fontWeight:'bold',marginBottom:10,fontSize:13,color:'#003366'}}>
                Submitted Entries ({entries.length})
              </div>
              <div style={{overflowX:'auto'}}>
                <table style={{width:'100%',borderCollapse:'collapse',fontSize:12}}>
                  <thead>
                    <tr style={{background:'#f0f4ff'}}>
                      <th style={{padding:'8px 10px',border:'1px solid #ddd',textAlign:'left'}}>S.No</th>
                      <th style={{padding:'8px 10px',border:'1px solid #ddd',textAlign:'left'}}>Department</th>
                      {sec.fields.map(f=>(
                        <th key={f.k} style={{padding:'8px 10px',border:'1px solid #ddd',textAlign:'left',whiteSpace:'nowrap'}}>{f.l}</th>
                      ))}
                      <th style={{padding:'8px 10px',border:'1px solid #ddd'}}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((e,i)=>(
                      <tr key={i} style={{background:i%2===0?'white':'#fafafa'}}>
                        <td style={{padding:'7px 10px',border:'1px solid #ddd'}}>{i+1}</td>
                        <td style={{padding:'7px 10px',border:'1px solid #ddd'}}>{e.department||dept}</td>
                        {sec.fields.map(f=>(
                          <td key={f.k} style={{padding:'7px 10px',border:'1px solid #ddd',whiteSpace:'nowrap'}}>
                            {f.type==='date'?fmt(e[f.k]):e[f.k]||'-'}
                          </td>
                        ))}
                        <td style={{padding:'7px 10px',border:'1px solid #ddd',textAlign:'center'}}>
                          <button onClick={()=>deleteEntry(i)} style={{padding:'3px 10px',background:'#fee',color:'#c00',border:'1px solid #fcc',borderRadius:4,cursor:'pointer',fontSize:11}}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FILTER & VIEW */}
      {view === 'filter' && (
        <div>
          <div style={card}>
            <div style={{fontWeight:'bold',marginBottom:14,color:'#003366',fontSize:14}}>Filter Data</div>
            <div style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'flex-end'}}>
              <div style={{flex:1,minWidth:150}}>
                <label style={lbl}>Department</label>
                <select value={filterDept} onChange={e=>setFilterDept(e.target.value)} style={inp}>
                  <option>All</option>
                  {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
                </select>
              </div>
              <div style={{flex:1,minWidth:150}}>
                <label style={lbl}>Filter By</label>
                <select value={filterMode} onChange={e=>setFilterMode(e.target.value)} style={inp}>
                  <option value="week">By Week</option>
                  <option value="custom">Custom Date Range</option>
                </select>
              </div>
              {filterMode==='week' ? (
                <div style={{flex:2,minWidth:220}}>
                  <label style={lbl}>Select Week</label>
                  <select value={filterWeek} onChange={e=>setFilterWeek(e.target.value)} style={inp}>
                    {WEEKS.map(w=><option key={w}>{w}</option>)}
                  </select>
                </div>
              ) : (
                <>
                  <div style={{flex:1,minWidth:150}}>
                    <label style={lbl}>From Date</label>
                    <input type="date" value={filterFrom} onChange={e=>setFilterFrom(e.target.value)} style={inp}/>
                  </div>
                  <div style={{flex:1,minWidth:150}}>
                    <label style={lbl}>To Date</label>
                    <input type="date" value={filterTo} onChange={e=>setFilterTo(e.target.value)} style={inp}/>
                  </div>
                </>
              )}
              <button onClick={fetchAll} style={{padding:'8px 24px',background:'#003366',color:'white',border:'none',borderRadius:6,cursor:'pointer',fontWeight:'bold',height:36}}>Apply Filter</button>
            </div>
          </div>

          {getFilteredReports().length === 0 && (
            <div style={{textAlign:'center',padding:40,color:'#999',background:'white',borderRadius:8}}>No data found. Click Apply Filter to search.</div>
          )}

          {getFilteredReports().map((r,ri)=>(
            <div key={ri} style={card}>
              <div style={{fontWeight:'bold',color:'#003366',marginBottom:14,fontSize:14,borderBottom:'2px solid #003366',paddingBottom:8}}>
                Department: {r.department} &nbsp;|&nbsp; Week: {r.weekDuration}
              </div>
              {SECTIONS.map(s=>{
                const ents = r.sections?.[s.key] || [];
                if(!ents.length) return null;
                return (
                  <div key={s.key} style={{marginBottom:16}}>
                    <div style={{fontSize:13,fontWeight:'bold',marginBottom:8,color:'#333'}}>
                      {s.label}
                      <span style={{background:'#e8f4e8',color:'#2d7a2d',padding:'2px 8px',borderRadius:4,fontSize:11,fontWeight:'normal',marginLeft:8}}>{ents.length} entries</span>
                    </div>
                    <div style={{overflowX:'auto'}}>
                      <table style={{width:'100%',borderCollapse:'collapse',fontSize:12}}>
                        <thead>
                          <tr style={{background:'#f0f4ff'}}>
                            <th style={{padding:'7px 10px',border:'1px solid #ddd',textAlign:'left'}}>S.No</th>
                            <th style={{padding:'7px 10px',border:'1px solid #ddd',textAlign:'left'}}>Department</th>
                            {s.fields.map(f=><th key={f.k} style={{padding:'7px 10px',border:'1px solid #ddd',textAlign:'left',whiteSpace:'nowrap'}}>{f.l}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {ents.map((e,i)=>(
                            <tr key={i} style={{background:i%2===0?'white':'#fafafa'}}>
                              <td style={{padding:'7px 10px',border:'1px solid #ddd'}}>{i+1}</td>
                              <td style={{padding:'7px 10px',border:'1px solid #ddd'}}>{e.department||r.department}</td>
                              {s.fields.map(f=>(
                                <td key={f.k} style={{padding:'7px 10px',border:'1px solid #ddd',whiteSpace:'nowrap'}}>
                                  {f.type==='date'?fmt(e[f.k]):e[f.k]||'-'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* DASHBOARD */}
      {view === 'dashboard' && (
        <div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:12,marginBottom:16}}>
            {[{l:'Departments',v:DEPARTMENTS.length},{l:'Weeks Available',v:WEEKS.length},{l:'Total Sections',v:SECTIONS.length},{l:'Reports in DB',v:allReports.length}].map((m,i)=>(
              <div key={i} style={{background:'white',border:'1px solid #ddd',borderRadius:8,padding:16,textAlign:'center'}}>
                <div style={{fontSize:30,fontWeight:'bold',color:'#003366'}}>{m.v}</div>
                <div style={{fontSize:12,color:'#666',marginTop:4}}>{m.l}</div>
              </div>
            ))}
          </div>
          <div style={card}>
            <div style={{fontWeight:'bold',marginBottom:12,color:'#003366',fontSize:14}}>All 18 Sections Overview</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:8}}>
              {SECTIONS.map((s,i)=>(
                <div key={i} style={{padding:'8px 12px',background:'#f8f9ff',borderRadius:6,border:'1px solid #e0e4f0',fontSize:13,display:'flex',alignItems:'center',gap:8}}>
                  <span style={{width:22,height:22,background:'#003366',color:'white',borderRadius:4,display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:10,flexShrink:0}}>{i+1}</span>
                  {s.label.replace(/^\d+[ab]?\.\s/,'')}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}