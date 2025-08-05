import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function CourseQuiz() {
  const { id } = useParams();
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  const questions = [
    {
      q: 'ما هو التصيد الإلكتروني؟',
      options: ['خداع المستخدمين', 'تحديث النظام'],
      answer: 'خداع المستخدمين'
    },
    {
      q: 'ما هو الهدف من الأمن السيبراني؟',
      options: ['حماية الأنظمة', 'تخريب الأنظمة'],
      answer: 'حماية الأنظمة'
    },
    // أكمل حتى 10 أسئلة
  ];

  const handleAnswer = (option) => {
    if (option === questions[step].answer) {
      setScore(score + 1);
    }
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setStep(0);
    setScore(0);
    setFinished(false);
    setShowAnswers(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {!finished ? (
        <div className="glass p-6 rounded-xl shadow space-y-4">
          <h2 className="text-2xl font-bold">السؤال {step + 1} من {questions.length}</h2>
          <p>{questions[step].q}</p>
          <div className="flex flex-col gap-3">
            {questions[step].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                className="btn-secondary"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass p-6 rounded-xl shadow text-center space-y-4">
          <h2 className="text-3xl font-bold">🎉 نتيجتك</h2>
          <p>لقد أجبت بشكل صحيح على {score} من {questions.length} أسئلة.</p>

          {score >= 7 ? (
            <>
              <p className="text-green-600 dark:text-green-400">✅ تهانينا! يمكنك استلام شهادتك.</p>
              <Link to="/certificate" className="btn-primary inline-block">📥 احصل على شهادتك</Link>
            </>
          ) : (
            <>
              <p className="text-red-600 dark:text-red-400">❗ لم تجتز الاختبار بنجاح.</p>
              <button onClick={() => setShowAnswers(true)} className="btn-secondary">👁️ عرض الأجوبة الصحيحة</button>
              <button onClick={handleRetry} className="btn-primary mt-2">🔁 إعادة الاختبار</button>
            </>
          )}

          {showAnswers && (
            <div className="mt-4 text-left space-y-2">
              <h3 className="font-bold">✅ الأجوبة الصحيحة:</h3>
              {questions.map((q, i) => (
                <p key={i}>• {q.q} ➜ {q.answer}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

