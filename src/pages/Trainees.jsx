// src/pages/Trainees.jsx

import { useEffect, useState } from 'react';
import api from '../api';

export default function Trainees() {
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [email, setEmail]             = useState('');
  const [copied, setCopied]           = useState(false);
  const [unifiedList, setUnifiedList] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');
  const [detailedError, setDetailedError] = useState('');

  // اضبط هذا الرابط في .env أو جلبه من API لاحقاً
  const companyInviteLink = process.env.REACT_APP_INVITE_LINK || 
    'https://platform.com/register?company=acme123';

  const fetchData = async () => {
    setLoading(true);
    setError(''); setDetailedError('');
    try {
      const [traineesRes, invitesRes] = await Promise.all([
        api.get('/trainees/'),
        api.get('/invitations/'),
      ]);

      const merged = [
        ...traineesRes.data.map(t => ({
          name:      t.name,
          email:     t.email,
          status:    'مسجل',
          lastLogin: t.last_login?.slice(0,10) || '-',
          sentAt:    '-',
        })),
        ...invitesRes.data.map(i => ({
          name:      '-',
          email:     i.email,
          status:    'دعوة مرسلة',
          lastLogin: '-',
          sentAt:    i.sent_at?.slice(0,10) || '-',
        })),
      ];

      setUnifiedList(merged);
    } catch (err) {
      console.error('API ERROR:', err);
      setError('حدث خطأ أثناء جلب البيانات.');
      setDetailedError(
        err.response
          ? `(${err.response.status}) ${JSON.stringify(err.response.data)}`
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSendInvite = async () => {
    if (!email) return;
    try {
      await api.post('/invitations/', { email });
      setEmail(''); setShowInviteForm(false);
      fetchData();
    } catch (err) {
      console.error('Invite Error:', err);
      alert('فشل إرسال الدعوة. تحقق من البريد أو الاتصال.');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(companyInviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div dir="rtl" className="bg-gray-100 min-h-screen p-6 space-y-6">
      {/* العنوان وزر الدعوة */}
      <div className="flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold">📌 إدارة المتدربين</h1>
        <button
          onClick={() => setShowInviteForm(v => !v)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          + دعوة متدرب
        </button>
      </div>

      {/* نموذج إرسال الدعوة */}
      {showInviteForm && (
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">✉️ إرسال دعوة جديدة</h2>
          <div className="flex gap-4">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="أدخل البريد الإلكتروني"
              className="flex-1 border rounded-lg px-3 py-2"
            />
            <button
              onClick={handleSendInvite}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              إرسال
            </button>
          </div>
        </div>
      )}

      {/* رابط الدعوة العام */}
      <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
        <span className="font-semibold">🌐 رابط الدعوة العام:</span>
        <input
          type="text"
          value={companyInviteLink}
          readOnly
          className="flex-1 bg-gray-100 border rounded-lg px-3 py-2"
        />
        <button
          onClick={handleCopyLink}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {copied ? '✅ تم النسخ' : '📋 نسخ الرابط'}
        </button>
      </div>

      {/* الحالة التحميلية أو الخطأ */}
      {loading && <p className="text-center text-indigo-600">⏳ جارٍ التحميل...</p>}
      {error && !loading && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          <p className="font-semibold">{error}</p>
          {detailedError && <p className="mt-2 text-sm">{detailedError}</p>}
        </div>
      )}

      {/* الجدول */}
      {!loading && !error && (
        <div className="overflow-x-auto bg-white shadow-md rounded-xl p-4">
          <table className="w-full text-right">
            <thead className="bg-indigo-600 text-white rounded-t-xl">
              <tr>
                {['الاسم','البريد الإلكتروني','الحالة','آخر دخول','تاريخ الدعوة'].map(col => (
                  <th key={col} className="p-3">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {unifiedList.map((row,i)=>(
                <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-3">{row.name}</td>
                  <td className="p-3">{row.email}</td>
                  <td className="p-3">{row.status}</td>
                  <td className="p-3">{row.lastLogin}</td>
                  <td className="p-3">{row.sentAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

