import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // 1. State สำหรับสลับเมนู: เพิ่ม 'home' เป็นหน้าแรกสุด
  const [currentMenu, setCurrentMenu] = useState('home');
  // viewMode: 'list' (หน้ารายการ), 'add' (หน้าฟอร์มเพิ่มข้อมูล), 'edit' (หน้าฟอร์มแก้ไขข้อมูล)
  const [viewMode, setViewMode] = useState('list');
  // editId: สำหรับเก็บ ID ของแถวที่กำลังแก้ไขอยู่
  const [editId, setEditId] = useState(null);

  // 2. Mock Database (จำลองข้อมูลในระบบตามใบงานที่ 8)
  const [subjects, setSubjects] = useState([
    { id: "306-13-04", nameTh: "ภาษา PHP เบื้องต้น", nameEn: "Basic PHP", description: "เรียนรู้เกี่ยวกับภาษา PHP เบื้องต้น", credits: "3(2-2-5)", group: "กลุ่มวิชาศึกษาทั่วไป" },
    { id: "309-01-311", nameTh: "เครือข่ายเบื้องต้น", nameEn: "Basic Network", description: "เรียนรู้เกี่ยวกับเครือข่ายเบื้องต้น", credits: "3(2-2-4)", group: "กลุ่มวิชาเลือกเสรี" }
  ]);

  const [subjectTypes, setSubjectTypes] = useState([
    { id: "1", name: "พื้นฐานวิชาชีพ" }, { id: "2", name: "ชีพบังคับ" }, { id: "3", name: "เลือกเสรี" }, { id: "4", name: "ศึกษาทั่วไป" }
  ]);

  const [users, setUsers] = useState([
    { id: "1", username: "user1", firstname: "Jarunee", lastname: "Thongaram", status: "user" },
    { id: "2", username: "staff", firstname: "ผู้ดูแลระบบ", lastname: "พนักงานฝ่ายไอที", status: "admin" },
    { id: "3", username: "user2", firstname: "ดุจดาว", lastname: "มานะดี", status: "user" }
  ]);

  const [newsList, setNewsList] = useState([
    { id: "1", title: "ทดสอบข่าว 1", detail: "ทดสอบรายละเอียดข่าว 1", date: "2025-05-22 09:34:59", status: "เปิด" },
    { id: "2", title: "ทดสอบข่าว 2", detail: "ทดสอบข่าว 2", date: "2025-05-22 10:34:59", status: "ปิด" }
  ]);

  // State สำหรับ Form ต่าง ๆ
  const [subjectForm, setSubjectForm] = useState({ id: '', nameTh: '', nameEn: '', credits: '', description: '', group: 'พื้นฐานวิชาชีพ' });
  const [typeForm, setTypeForm] = useState({ id: '', name: '' });
  const [userForm, setUserForm] = useState({ firstname: '', lastname: '', username: '', password: '', status: 'user' });
  const [newsForm, setNewsForm] = useState({ title: '', detail: '', status: 'เปิด' });

  // ----------------------------------------------------
  // ฟังก์ชันสำหรับการ ลบ (Delete) ของทุกหน้า
  // ----------------------------------------------------
  const handleDeleteSubject = (id) => {
    if (window.confirm('คุณต้องการลบรายวิชานี้ใช่หรือไม่?')) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const handleDeleteType = (id) => {
    if (window.confirm('คุณต้องการลบกลุ่มวิชานี้ใช่หรือไม่?')) {
      setSubjectTypes(subjectTypes.filter(t => t.id !== id));
    }
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('คุณต้องการลบผู้ใช้งานนี้ใช่หรือไม่?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleDeleteNews = (id) => {
    if (window.confirm('คุณต้องการลบข่าวประชาสัมพันธ์นี้ใช่หรือไม่?')) {
      setNewsList(newsList.filter(n => n.id !== id));
    }
  };

  // ----------------------------------------------------
  // ฟังก์ชันสำหรับการกด แก้ไข เพื่อดึงข้อมูลเดิมเข้าฟอร์ม (Edit Start)
  // ----------------------------------------------------
  const startEditSubject = (sub) => {
    setEditId(sub.id);
    setSubjectForm(sub);
    setViewMode('edit');
  };

  const startEditType = (type) => {
    setEditId(type.id);
    setTypeForm(type);
    setViewMode('edit');
  };

  const startEditUser = (u) => {
    setEditId(u.id);
    setUserForm({ ...u, password: '' }); // เคลียร์ช่องรหัสผ่านให้กรอกใหม่
    setViewMode('edit');
  };

  const startEditNews = (n) => {
    setEditId(n.id);
    setNewsForm(n);
    setViewMode('edit');
  };

  // ----------------------------------------------------
  // ฟังก์ชันบันทึกข้อมูลรายวิชา (ทั้งเพิ่มและแก้ไข)
  // ----------------------------------------------------
  const handleSubjectSubmit = (e) => {
    e.preventDefault();
    if (viewMode === 'edit') {
      setSubjects(subjects.map(s => s.id === editId ? subjectForm : s));
      alert('แก้ไขรายวิชาสำเร็จ!');
    } else {
      if (subjects.some(s => s.id === subjectForm.id)) { alert('รหัสวิชานี้มีอยู่แล้วในระบบ!'); return; }
      setSubjects([...subjects, subjectForm]);
      alert('บันทึกรายวิชาสำเร็จ!');
    }
    setSubjectForm({ id: '', nameTh: '', nameEn: '', credits: '', description: '', group: 'พื้นฐานวิชาชีพ' });
    setViewMode('list');
  };

  // ฟังก์ชันบันทึกข้อมูลกลุ่มวิชา (ทั้งเพิ่มและแก้ไข)
  const handleTypeSubmit = (e) => {
    e.preventDefault();
    if (viewMode === 'edit') {
      setSubjectTypes(subjectTypes.map(t => t.id === editId ? typeForm : t));
      alert('แก้ไขกลุ่มวิชาสำเร็จ!');
    } else {
      if (subjectTypes.some(t => t.id === typeForm.id)) { alert('รหัสกลุ่มวิชานี้มีอยู่แล้วในระบบ!'); return; }
      setSubjectTypes([...subjectTypes, typeForm]);
      alert('บันทึกกลุ่มวิชาสำเร็จ!');
    }
    setTypeForm({ id: '', name: '' });
    setViewMode('list');
  };

  // ฟังก์ชันบันทึกข้อมูลผู้ใช้งาน (ทั้งเพิ่มและแก้ไข)
  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (viewMode === 'edit') {
      setUsers(users.map(u => u.id === editId ? { ...u, ...userForm } : u));
      alert('แก้ไขข้อมูลผู้ใช้สำเร็จ!');
    } else {
      const newUser = {
        id: (users.length + 1).toString(),
        username: userForm.username,
        firstname: userForm.firstname,
        lastname: userForm.lastname,
        status: userForm.status
      };
      setUsers([...users, newUser]);
      alert('บันทึกผู้ใช้สำเร็จ!');
    }
    setUserForm({ firstname: '', lastname: '', username: '', password: '', status: 'user' });
    setViewMode('list');
  };

  // ฟังก์ชันบันทึกข้อมูลข่าวสาร (ทั้งเพิ่มและแก้ไข)
  const handleNewsSubmit = (e) => {
    e.preventDefault();
    if (viewMode === 'edit') {
      setNewsList(newsList.map(n => n.id === editId ? { ...n, ...newsForm } : n));
      alert('แก้ไขข่าวสำเร็จ!');
    } else {
      const newNews = {
        id: (newsList.length + 1).toString(),
        title: newsForm.title,
        detail: newsForm.detail,
        date: new Date().toISOString().replace('T', ' ').substring(0, 19),
        status: newsForm.status
      };
      setNewsList([...newsList, newNews]);
      alert('บันทึกข่าวสำเร็จ!');
    }
    setNewsForm({ title: '', detail: '', status: 'เปิด' });
    setViewMode('list');
  };

  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh", paddingBottom: "50px" }}>
      
      {/* ----------------- MENU (แถบด้านบน) ดีไซน์ตามใบงาน ----------------- */}
      <nav className="navbar navbar-expand-lg navbar-dark d-flex justify-content-between p-0 shadow-sm" style={{ background: "#6351ce" }}>
        <div className="navbar-nav d-flex flex-row align-items-center">
          <a href="#" className="nav-link text-white px-3 py-3 fw-semibold" style={{ background: currentMenu === 'home' ? '#4caf50' : 'transparent' }} onClick={() => { setCurrentMenu('home'); setViewMode('list'); }}>🏠 HOME</a>
          <a href="#" className="nav-link text-white px-3 py-3 fw-semibold" style={{ background: currentMenu === 'news' ? 'rgba(0,0,0,0.15)' : 'transparent' }} onClick={() => { setCurrentMenu('news'); setViewMode('list'); }}>NEWS</a>
          <a href="#" className="nav-link text-white px-3 py-3 fw-semibold" style={{ background: currentMenu === 'subject' ? 'rgba(0,0,0,0.15)' : 'transparent' }} onClick={() => { setCurrentMenu('subject'); setViewMode('list'); }}>SUBJECT</a>
          <a href="#" className="nav-link text-white px-3 py-3 fw-semibold" style={{ background: currentMenu === 'subject_type' ? 'rgba(0,0,0,0.15)' : 'transparent' }} onClick={() => { setCurrentMenu('subject_type'); setViewMode('list'); }}>SUBJECT TYPE</a>
          <a href="#" className="nav-link text-white px-3 py-3 fw-semibold" style={{ background: currentMenu === 'user' ? 'rgba(0,0,0,0.15)' : 'transparent' }} onClick={() => { setCurrentMenu('user'); setViewMode('list'); }}>USER</a>
        </div>
        <button className="btn text-white fw-semibold h-100 px-4 py-3 border-0" style={{ background: "#b32424", borderRadius: "0" }}>
          LOGOUT ⭧
        </button>
      </nav>

      {/* ----------------- CONTENT AREA ----------------- */}
      <div className="container mt-4">
        
        {/* ====================================================
            [1] หน้าแรกสุด: HOME PAGE (Dashboard สรุปข้อมูลระบบ)
            ==================================================== */}
        {currentMenu === 'home' && (
          <div>
            <div className="card border-0 p-4 mb-4 shadow-sm text-white" style={{ background: "linear-gradient(135deg, #6351ce 0%, #8275e0 100%)", borderRadius: "15px" }}>
              <h2 className="fw-bold">👋 ยินดีต้อนรับเข้าสู่ระบบ dbreactsubject</h2>
              <p className="mb-0 text-white-50">ระบบจัดการข้อมูลวิชา กลุ่มวิชา ข่าวสาร และผู้ใช้งาน (ใบงานที่ 8)</p>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-md-3" onClick={() => setCurrentMenu('subject')} style={{ cursor: "pointer" }}>
                <div className="card border-0 shadow-sm p-3 text-center" style={{ backgroundColor: "#e3f2fd", borderRadius: "12px" }}>
                  <div style={{ fontSize: "2.5rem" }}>📚</div>
                  <h5 className="fw-bold mt-2" style={{ color: "#2c4e75" }}>รายวิชาทั้งหมด</h5>
                  <h3 className="fw-bold text-primary">{subjects.length} วิชา</h3>
                </div>
              </div>
              <div className="col-md-3" onClick={() => setCurrentMenu('subject_type')} style={{ cursor: "pointer" }}>
                <div className="card border-0 shadow-sm p-3 text-center" style={{ backgroundColor: "#e8f5e9", borderRadius: "12px" }}>
                  <div style={{ fontSize: "2.5rem" }}>🗂️</div>
                  <h5 className="fw-bold mt-2" style={{ color: "#2c4e75" }}>กลุ่มวิชา</h5>
                  <h3 className="fw-bold text-success">{subjectTypes.length} กลุ่ม</h3>
                </div>
              </div>
              <div className="col-md-3" onClick={() => setCurrentMenu('user')} style={{ cursor: "pointer" }}>
                <div className="card border-0 shadow-sm p-3 text-center" style={{ backgroundColor: "#fff3e0", borderRadius: "12px" }}>
                  <div style={{ fontSize: "2.5rem" }}>👥</div>
                  <h5 className="fw-bold mt-2" style={{ color: "#2c4e75" }}>ผู้ใช้งานในระบบ</h5>
                  <h3 className="fw-bold" style={{ color: "#ef6c00" }}>{users.length} คน</h3>
                </div>
              </div>
              <div className="col-md-3" onClick={() => setCurrentMenu('news')} style={{ cursor: "pointer" }}>
                <div className="card border-0 shadow-sm p-3 text-center" style={{ backgroundColor: "#f3e5f5", borderRadius: "12px" }}>
                  <div style={{ fontSize: "2.5rem" }}>📰</div>
                  <h5 className="fw-bold mt-2" style={{ color: "#2c4e75" }}>ข่าวประชาสัมพันธ์</h5>
                  <h3 className="fw-bold" style={{ color: "#8e24aa" }}>{newsList.length} เรื่อง</h3>
                </div>
              </div>
            </div>

            <div className="card border-0 p-4 shadow-sm text-center" style={{ borderRadius: "12px", backgroundColor: "#f8f9fa" }}>
              <p className="text-secondary mb-3">ต้องการลงทะเบียนเพิ่มรายวิชาใหม่เข้าสู่ระบบใช่หรือไม่?</p>
              <div>
                <button className="btn text-white px-4 py-2 fw-semibold" style={{ background: "#f06e3b", border: "none" }} 
                        onClick={() => { setCurrentMenu('subject'); setViewMode('add'); setSubjectForm({ id: '', nameTh: '', nameEn: '', credits: '', description: '', group: 'พื้นฐานวิชาชีพ' }); }}>
                  ➕ คลิกที่นี่เพื่อเพิ่มรายวิชาใหม่
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================
            [2] หน้าเมนูย่อย: SUBJECT (จัดการรายวิชา)
            ==================================================== */}
        {currentMenu === 'subject' && (
          viewMode === 'list' ? (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>🗂️ รายวิชาที่เปิดสอน</div>
              <button className="btn text-white mb-3 fw-semibold" style={{ background: "#f06e3b", borderRadius: "5px" }} onClick={() => { setViewMode('add'); setSubjectForm({ id: '', nameTh: '', nameEn: '', credits: '', description: '', group: 'พื้นฐานวิชาชีพ' }); }}>+ เพิ่มรายวิชา</button>
              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead style={{ backgroundColor: "#dddddd" }}>
                    <tr className="text-dark fw-bold">
                      <th style={{ width: "15%" }}>รหัสวิชา</th>
                      <th style={{ width: "55%" }}>ชื่อวิชาและค่าอธิบายรายวิชา</th>
                      <th style={{ width: "15%" }}>หน่วยกิต</th>
                      <th style={{ width: "15%", textAlign: "center" }}>แก้ไข/ลบ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((sub) => (
                      <React.Fragment key={sub.id}>
                        <tr>
                          <td rowSpan="4" className="fw-bold align-top pt-2">{sub.id}</td>
                          <td className="fw-bold">{sub.nameTh}</td>
                          <td rowSpan="4" className="align-top pt-2">{sub.credits}</td>
                          <td rowSpan="4" className="text-center">
                            {/* ปุ่มแก้ไขรายวิชา */}
                            <button className="btn btn-sm text-white me-2" style={{ backgroundColor: "#5cb8ff" }} onClick={() => startEditSubject(sub)}>✏️</button>
                            {/* ปุ่มลบรายวิชา */}
                            <button className="btn btn-sm text-white" style={{ backgroundColor: "#e05d5d" }} onClick={() => handleDeleteSubject(sub.id)}>🗑️</button>
                          </td>
                        </tr>
                        <tr><td className="text-muted small">{sub.nameEn}</td></tr>
                        <tr><td className="text-secondary small">{sub.description}</td></tr>
                        <tr><td><span className="badge bg-secondary">{sub.group}</span></td></tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>
                {viewMode === 'edit' ? 'แก้ไขรายวิชาที่เปิดสอน' : 'เพิ่มรายวิชาที่เปิดสอน'}
              </div>
              <form onSubmit={handleSubjectSubmit}>
                <div className="mb-3"><label className="form-label fw-bold">รหัสวิชา</label><input type="text" className="form-control" value={subjectForm.id} onChange={e => setSubjectForm({...subjectForm, id: e.target.value})} disabled={viewMode === 'edit'} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">ชื่อวิชา (ภาษาไทย)</label><input type="text" className="form-control" value={subjectForm.nameTh} onChange={e => setSubjectForm({...subjectForm, nameTh: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">ชื่อวิชา (ภาษาอังกฤษ)</label><input type="text" className="form-control" value={subjectForm.nameEn} onChange={e => setSubjectForm({...subjectForm, nameEn: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">หน่วยกิต</label><input type="text" className="form-control" placeholder="เช่น 3(2-2-5)" value={subjectForm.credits} onChange={e => setSubjectForm({...subjectForm, credits: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">ค่าอธิบายรายวิชา</label><textarea className="form-control" rows="3" value={subjectForm.description} onChange={e => setSubjectForm({...subjectForm, description: e.target.value})}></textarea></div>
                <div className="mb-4">
                  <label className="form-label fw-bold">กลุ่มวิชา</label>
                  <select className="form-select" value={subjectForm.group} onChange={e => setSubjectForm({...subjectForm, group: e.target.value})}>
                    {subjectTypes.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn text-white px-4" style={{ backgroundColor: "#5cb8ff" }}>SAVE</button>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setViewMode('list')}>ยกเลิก</button>
                </div>
              </form>
            </div>
          )
        )}

        {/* ====================================================
            [3] หน้าเมนูย่อย: SUBJECT TYPE (จัดการกลุ่มวิชา)
            ==================================================== */}
        {currentMenu === 'subject_type' && (
          viewMode === 'list' ? (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>🗂️ กลุ่มวิชา</div>
              <button className="btn text-white mb-3 fw-semibold" style={{ background: "#f06e3b", borderRadius: "5px" }} onClick={() => { setViewMode('add'); setTypeForm({ id: '', name: '' }); }}>+ เพิ่มกลุ่มวิชา</button>
              <table className="table table-bordered align-middle">
                <thead style={{ backgroundColor: "#dddddd" }}>
                  <tr className="fw-bold">
                    <th style={{ width: "20%" }}>รหัสกลุ่มวิชา</th>
                    <th style={{ width: "60%" }}>ชื่อกลุ่มวิชา</th>
                    <th style={{ width: "20%", textAlign: "center" }}>แก้ไข/ลบ</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectTypes.map((type) => (
                    <tr key={type.id}>
                      <td className="fw-bold">{type.id}</td>
                      <td>{type.name}</td>
                      <td className="text-center">
                        {/* ปุ่มแก้ไขกลุ่มวิชา */}
                        <button className="btn btn-sm text-white me-2" style={{ backgroundColor: "#5cb8ff" }} onClick={() => startEditType(type)}>✏️</button>
                        {/* ปุ่มลบกลุ่มวิชา */}
                        <button className="btn btn-sm text-white" style={{ backgroundColor: "#e05d5d" }} onClick={() => handleDeleteType(type.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>
                {viewMode === 'edit' ? 'แก้ไขกลุ่มวิชา' : 'เพิ่มกลุ่มวิชา'}
              </div>
              <form onSubmit={handleTypeSubmit}>
                <div className="mb-3"><label className="form-label fw-bold">รหัสกลุ่มวิชา</label><input type="text" className="form-control" value={typeForm.id} onChange={e => setTypeForm({...typeForm, id: e.target.value})} disabled={viewMode === 'edit'} required /></div>
                <div className="mb-4"><label className="form-label fw-bold">ชื่อกลุ่มวิชา</label><input type="text" className="form-control" value={typeForm.name} onChange={e => setTypeForm({...typeForm, name: e.target.value})} required /></div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn text-white px-4" style={{ backgroundColor: "#5cb8ff" }}>SAVE</button>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setViewMode('list')}>ยกเลิก</button>
                </div>
              </form>
            </div>
          )
        )}

        {/* ====================================================
            [4] หน้าเมนูย่อย: USER (จัดการผู้ใช้งาน)
            ==================================================== */}
        {currentMenu === 'user' && (
          viewMode === 'list' ? (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>👥 จัดการผู้ใช้งานระบบ</div>
              <button className="btn text-white mb-3 fw-semibold" style={{ background: "#f06e3b", borderRadius: "5px" }} onClick={() => { setViewMode('add'); setUserForm({ firstname: '', lastname: '', username: '', password: '', status: 'user' }); }}>+ เพิ่มผู้ใช้งาน</button>
              <table className="table table-bordered align-middle">
                <thead style={{ backgroundColor: "#dddddd" }}>
                  <tr className="fw-bold">
                    <th>USERID</th><th>USERNAME</th><th>FIRSTNAME</th><th>LASTNAME</th><th>STATUS</th><th className="text-center">EDIT/DELETE</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td><td className="fw-bold">{u.username}</td><td>{u.firstname}</td><td>{u.lastname}</td><td>{u.status}</td>
                      <td className="text-center">
                        {/* ปุ่มแก้ไขผู้ใช้งาน */}
                        <button className="btn btn-sm text-white me-2" style={{ backgroundColor: "#5cb8ff" }} onClick={() => startEditUser(u)}>✏️</button>
                        {/* ปุ่มลบผู้ใช้งาน */}
                        <button className="btn btn-sm text-white" style={{ backgroundColor: "#e05d5d" }} onClick={() => handleDeleteUser(u.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>
                {viewMode === 'edit' ? 'แก้ไขข้อมูลผู้ใช้' : 'เพิ่มข้อมูลผู้ใช้'}
              </div>
              <form onSubmit={handleUserSubmit}>
                <div className="mb-3"><label className="form-label fw-bold">FIRSTNAME</label><input type="text" className="form-control" value={userForm.firstname} onChange={e => setUserForm({...userForm, firstname: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">LASTNAME</label><input type="text" className="form-control" value={userForm.lastname} onChange={e => setUserForm({...userForm, lastname: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">USERNAME</label><input type="text" className="form-control" value={userForm.username} onChange={e => setUserForm({...userForm, username: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">PASSWORD</label><input type="password" className="form-control" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} required={viewMode !== 'edit'} placeholder={viewMode === 'edit' ? "กรอกเพื่อเปลี่ยนรหัสใหม่ (ถ้าไม่เปลี่ยนให้เว้นว่าง)" : ""} /></div>
                <div className="mb-4">
                  <label className="form-label fw-bold">STATUS</label>
                  <select className="form-select" value={userForm.status} onChange={e => setUserForm({...userForm, status: e.target.value})}>
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn text-white px-4" style={{ backgroundColor: "#5cb8ff" }}>SAVE</button>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setViewMode('list')}>ยกเลิก</button>
                </div>
              </form>
            </div>
          )
        )}

        {/* ====================================================
            [5] หน้าเมนูย่อย: NEWS (จัดการข่าวประชาสัมพันธ์)
            ==================================================== */}
        {currentMenu === 'news' && (
          viewMode === 'list' ? (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>📰 ข่าวประชาสัมพันธ์</div>
              <button className="btn text-white mb-3 fw-semibold" style={{ background: "#f06e3b", borderRadius: "5px" }} onClick={() => { setViewMode('add'); setNewsForm({ title: '', detail: '', status: 'เปิด' }); }}>+ เพิ่มข่าวใหม่</button>
              <table className="table table-bordered align-middle">
                <thead style={{ backgroundColor: "#dddddd" }}>
                  <tr className="fw-bold">
                    <th>รหัสข่าว</th><th>หัวข้อข่าวและรายละเอียด</th><th>วันที่ประกาศ</th><th>STATUS</th><th className="text-center">แก้ไข/ลบ</th>
                  </tr>
                </thead>
                <tbody>
                  {newsList.map((n) => (
                    <tr key={n.id}>
                      <td>{n.id}</td>
                      <td><strong>{n.title}</strong><br/><span className="text-muted small">{n.detail}</span></td>
                      <td className="small text-secondary">{n.date}</td>
                      <td>{n.status}</td>
                      <td className="text-center">
                        {/* ปุ่มแก้ไขข่าว */}
                        <button className="btn btn-sm text-white me-2" style={{ backgroundColor: "#5cb8ff" }} onClick={() => startEditNews(n)}>✏️</button>
                        {/* ปุ่มลบข่าว */}
                        <button className="btn btn-sm text-white" style={{ backgroundColor: "#e05d5d" }} onClick={() => handleDeleteNews(n.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              <div className="text-white p-3 mb-3 fw-semibold fs-5" style={{ background: "#444444", borderRadius: "8px" }}>
                {viewMode === 'edit' ? 'แก้ไขข่าวประชาสัมพันธ์' : 'เพิ่มข่าวประชาสัมพันธ์'}
              </div>
              <form onSubmit={handleNewsSubmit}>
                <div className="mb-3"><label className="form-label fw-bold">หัวข้อข่าว</label><input type="text" className="form-control" value={newsForm.title} onChange={e => setNewsForm({...newsForm, title: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label fw-bold">รายละเอียดข่าว</label><textarea className="form-control" rows="4" value={newsForm.detail} onChange={e => setNewsForm({...newsForm, detail: e.target.value})} required></textarea></div>
                <div className="mb-4">
                  <label className="form-label fw-bold">สถานะ</label>
                  <select className="form-select" value={newsForm.status} onChange={e => setNewsForm({...newsForm, status: e.target.value})}>
                    <option value="เปิด">เปิด</option>
                    <option value="ปิด">ปิด</option>
                  </select>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn text-white px-4" style={{ backgroundColor: "#5cb8ff" }}>SAVE</button>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setViewMode('list')}>ยกเลิก</button>
                </div>
              </form>
            </div>
          )
        )}

      </div>
    </div>
  );
}

export default App;