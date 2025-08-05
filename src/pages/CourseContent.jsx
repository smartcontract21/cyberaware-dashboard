import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import ProgressBar from '../components/ProgressBar';

export default function CourseContent() {
  const { id } = useParams();
  const [currentUnit, setCurrentUnit] = useState(0);
  const [completed, setCompleted] = useState([]);

  const content = [
    {
      title: 'مقدمة في الأمن السيبراني',
      text: 'في هذه الوحدة ستتعرف على أهمية الأمن السيبراني...',
      image: '/images/cyber1.jpg',
      questions: [
        { q: 'ما هو الأمن السيبراني؟', options: ['حماية الأنظمة', 'تخريب الأنظمة'], answer: 'حماية الأنظمة' }
      ]
    },
    {
      title: 'الهجمات الشائعة',
      text: 'في هذه الوحدة سنشرح أنواع الهجمات...',
      image: '/images/cyber2.jpg',
      questions: [
        { q: 'ما هي الهندسة الاجتماعية؟', options: ['خداع المستخدم', 'تحديث النظام'], answer: 'خداع المستخدم' }
      ]
    }
    // أضف وحدات إضافية حسب الحاجة
  ];

  const progressPercent = Math.round((completed.length / content.length) * 100);

  const handleCompleteUnit = () => {
    if (!completed.includes(currentUnit)) {
      setCompleted([...completed, currentUnit]);
    }
    if (currentUnit + 1 < content.length) {
      setCurrentUnit(currentUnit + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="glass p-6 rounded-xl shadow space-y-4">
        <h2 className="text-2xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{content[currentUnit].title}</h2>
        <ProgressBar progress={progressPercent} />
        <p className="text-gray-700 dark:text-gray-300">{content[currentUnit].text}</p>
        <img src={content[currentUnit].image} alt="" className="rounded-lg w-full object-cover" />

        <div className="space-y-2 mt-4">
          <h3 className="font-bold">✅ تحقق من معلوماتك</h3>
          {content[currentUnit].questions.map((question, i) => (
            <div key={i} className="space-y-2">
              <p>{question.q}</p>
              <div className="flex flex-wrap gap-3">
                {question.options.map((opt, j) => (
                  <button key={j} className="btn-secondary">{opt}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleCompleteUnit} className="btn-primary mt-4">
          ✅ تم الانتهاء من هذه الوحدة
        </button>
      </div>

      {progressPercent === 100 && (
        <Link to={`/course/${id}/quiz`} className="btn-primary inline-block text-center">
          🚀 ابدأ الاختبار النهائي
        </Link>
      )}
    </div>
  );
}

