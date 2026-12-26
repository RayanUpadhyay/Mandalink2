import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { TextLesson, Listening, ExamReading, Writing, Characters, WordList, loadProgress, saveProgress, KIND_ICON } from './Ib.jsx'
import { CH1 } from '../igcse/ch1.js'
import { CH2 } from '../igcse/ch2.js'
import { CH3 } from '../igcse/ch3.js'
import { CH4 } from '../igcse/ch4.js'
import { CH5 } from '../igcse/ch5.js'
import { speakChinese, isSpeechSupported } from '../utils/speech.js'
import './Ib.css'
import './Igcse.css'

// ---------------------------------------------------------------- course map
// Cambridge IGCSE Mandarin as a Foreign Language (0547): five topic areas, 25 chapters.
// Every passage, script and question is original to Mandalink. Unit A (chapters 1 to 5) is built so far.
const COURSE = [
  { letter: 'A', zh: '日常活动', en: 'Everyday activities', chapters: [
    { no: 1, zh: '问候与介绍', en: 'Greetings and introductions', data: CH1 },
    { no: 2, zh: '家庭和宠物', en: 'Family and pets', data: CH2 },
    { no: 3, zh: '我的每一天', en: 'Everyday life', data: CH3 },
    { no: 4, zh: '爱好', en: 'Hobbies', data: CH4 },
    { no: 5, zh: '饮食', en: 'Eating and drinking', data: CH5 }
  ] },
  { letter: 'B', zh: '个人与社会', en: 'Personal and social life', chapters: [
    { no: 6, zh: '健康与运动', en: 'Health and fitness' },
    { no: 7, zh: '家居生活', en: 'Home life' },
    { no: 8, zh: '衣服', en: 'Clothes' },
    { no: 9, zh: '买东西', en: 'Shopping' },
    { no: 10, zh: '居住环境', en: 'Living environment' }
  ] },
  { letter: 'C', zh: '周围世界', en: 'The world around us', chapters: [
    { no: 11, zh: '学校生活', en: 'School routine' },
    { no: 12, zh: '学校设施', en: 'School facilities' },
    { no: 13, zh: '天气与气候', en: 'Weather and climate' },
    { no: 14, zh: '交通工具', en: 'Transportation' },
    { no: 15, zh: '旅游经历', en: 'Holidays: travel experiences' },
    { no: 16, zh: '旅游计划', en: 'Holidays: planning a trip' },
    { no: 17, zh: '公共服务与海关', en: 'Public services and customs' }
  ] },
  { letter: 'D', zh: '工作世界', en: 'The world of work', chapters: [
    { no: 18, zh: '工作经验', en: 'Work experience' },
    { no: 19, zh: '申请工作', en: 'Applying for a job' },
    { no: 20, zh: '未来学业和职业规划', en: 'Future education and career plans' }
  ] },
  { letter: 'E', zh: '国际视野', en: 'International world', chapters: [
    { no: 21, zh: '访问名人', en: 'Interviewing Chinese celebrities' },
    { no: 22, zh: '科技与社交媒体', en: 'Technology and social media' },
    { no: 23, zh: '中国节日', en: 'Chinese festivals' },
    { no: 24, zh: '学中文', en: 'Learning Chinese as a foreign language' },
    { no: 25, zh: '拯救地球', en: 'Saving the planet' }
  ] }
]
const CHAPTERS = Object.fromEntries(COURSE.flatMap(u => u.chapters).filter(c => c.data).map(c => [c.data.id, c.data]))
const ICON = { ...KIND_ICON, learn: '学', speaking: '说', self: '评' }

// ================================================================= /igcse
export function IgcseHome() {
  const progress = loadProgress()
  const doneIn = ch => ch.sections.filter(s => progress[`${ch.id}/${s.id}`]).length
  return (
    <div className="page ib-page">
      <div className="ib-hero card ig-hero">
        <div className="ib-hero-tag">IGCSE Mandarin · Foreign Language 0547</div>
        <h2 className="page-h">IGCSE 中文课程</h2>
        <p className="helper">
          A beginner's course following the five IGCSE topic areas. Each chapter teaches its words and grammar, then
          practises them through reading, listening, speaking and writing, with exam-style questions, new characters with
          stroke order, and a self-assessment at the end. The first chapters show pinyin over every character.
        </p>
        <div className="ib-hero-note">Taking IB Chinese B? <Link to="/ib">Go to the IB course →</Link></div>
      </div>
      {COURSE.map(unit => (
        <section key={unit.letter} className="ib-theme">
          <h3 className="ib-theme-h"><span>UNIT {unit.letter}</span> {unit.zh} <em>{unit.en}</em></h3>
          <div className="ib-unit-grid">
            {unit.chapters.map(c => c.data ? (
              <Link key={c.no} to={`/igcse/${c.data.id}`} className="card ib-unit-card">
                <div className="ib-unit-no">Chapter {c.no}</div>
                <div className="ib-unit-zh">{c.zh}</div>
                <div className="ib-unit-en">{c.en}</div>
                <div className="ib-unit-prog">{doneIn(c.data)} / {c.data.sections.length} sections done</div>
              </Link>
            ) : (
              <div key={c.no} className="card ib-unit-card locked">
                <div className="ib-unit-no">Chapter {c.no}</div>
                <div className="ib-unit-zh">{c.zh}</div>
                <div className="ib-unit-en">{c.en}</div>
                <div className="ib-unit-prog">Coming soon</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

// ================================================================= /igcse/:chapterId
export function IgcseChapter() {
  const { chapterId } = useParams()
  const ch = CHAPTERS[chapterId]
  if (!ch) return <div className="page"><p className="helper">Chapter not found. <Link to="/igcse">Back to IGCSE</Link></p></div>
  const progress = loadProgress()
  return (
    <div className="page ib-page">
      <div className="ib-crumbs"><Link to="/igcse">IGCSE</Link> › Unit {ch.unitLetter} {ch.unitZh} › Chapter {ch.no}</div>
      <h2 className="page-h">{ch.zh} <span className="ib-sub">{ch.en}</span></h2>
      <p className="helper">{ch.intro}</p>
      <div className="ib-section-list">
        {ch.sections.map(s => {
          const p = progress[`${ch.id}/${s.id}`]
          return (
            <Link key={s.id} to={`/igcse/${ch.id}/${s.id}`} className="card ib-section-row">
              <div className={`ib-kind k-${s.kind}`}>{ICON[s.kind]}</div>
              <div className="ib-section-main">
                <div className="ib-section-label">{s.label} <span>{s.labelEn}</span></div>
                <div className="ib-section-title">{s.title}{s.textType && <em> · {s.textType}</em>}</div>
              </div>
              <div className="ib-section-done">{p ? (p.total ? `${p.score}/${p.total}` : '✓') : ''}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

// ================================================================= /igcse/:chapterId/:sectionId
export function IgcseSection() {
  const { chapterId, sectionId } = useParams()
  const ch = CHAPTERS[chapterId]
  const s = ch && ch.sections.find(x => x.id === sectionId)
  if (!s) return <div className="page"><p className="helper">Section not found. <Link to="/igcse">Back to IGCSE</Link></p></div>
  const next = ch.sections[ch.sections.indexOf(s) + 1]
  return (
    <div className="page ib-page">
      <div className="ib-crumbs"><Link to="/igcse">IGCSE</Link> › <Link to={`/igcse/${ch.id}`}>Chapter {ch.no} {ch.zh}</Link> › {s.labelEn}</div>
      <div className="ib-section-head">
        <span className={`ib-kind k-${s.kind}`}>{ICON[s.kind]}</span>
        <div>
          <div className="ib-section-label">{s.label} <span>{s.labelEn}</span></div>
          <h2 className="page-h ib-title">{s.title}</h2>
        </div>
      </div>
      {s.kind === 'learn' && <Learn ch={ch} s={s} />}
      {s.kind === 'text' && <TextLesson unit={ch} s={s} />}
      {s.kind === 'listening' && <Listening unit={ch} s={s} />}
      {s.kind === 'exam' && <ExamReading unit={ch} s={s} />}
      {s.kind === 'speaking' && <Speaking ch={ch} s={s} />}
      {s.kind === 'writing' && <Writing unit={ch} s={s} />}
      {s.kind === 'characters' && <Characters unit={ch} />}
      {s.kind === 'self' && <SelfCheck ch={ch} s={s} />}
      {next && <div className="ib-next"><Link className="btn primary" to={`/igcse/${ch.id}/${next.id}`}>Next: {next.labelEn} →</Link></div>}
    </div>
  )
}

// ---------------------------------------------------------------- 学习目标, words, grammar, culture
function Say({ text }) {
  if (!isSpeechSupported()) return null
  return <button className="ib-linkbtn ig-say" onClick={() => speakChinese(text)} title="Hear it">🔊</button>
}

function Learn({ ch, s }) {
  useEffect(() => { saveProgress(ch.id, s.id, 0, 0) }, [])
  return (
    <>
      <div className="card ib-group">
        <div className="ib-instr">本单元，你会 <span>In this chapter you will</span></div>
        <ul className="ig-objectives">{s.objectives.map(([zh, en]) => <li key={zh}><b>{zh}</b><span>{en}</span></li>)}</ul>
      </div>
      <WordList words={s.words} />
      {s.grammar.map(g => (
        <div key={g.title} className="card ib-group ig-grammar">
          <div className="ib-instr">语法 {g.title} <span>{g.titleEn}</span></div>
          {g.points.map(p => <p key={p} className="ig-point">{p}</p>)}
          <div className="ig-examples">
            {g.examples.map(([zh, py, en]) => (
              <div key={zh} className="ig-example"><div><b>{zh}</b><Say text={zh} /></div><span>{py}</span><em>{en}</em></div>
            ))}
          </div>
        </div>
      ))}
      {s.culture && (
        <div className="card ib-group ig-culture">
          <div className="ib-instr">文化 <span>Culture · {s.culture.title}</span></div>
          <p>{s.culture.text}</p>
        </div>
      )}
      {s.tip && (
        <div className="card ib-group ig-tip">
          <div className="ib-instr">小贴士 <span>Top tip</span></div>
          <p>{s.tip}</p>
        </div>
      )}
    </>
  )
}

// ---------------------------------------------------------------- 说话 Speaking
// Each prompt can be heard, answered aloud, then compared with a model answer.
function Speaking({ ch, s }) {
  const [shown, setShown] = useState({})
  useEffect(() => { saveProgress(ch.id, s.id, 0, 0) }, [])
  return (
    <>
      {s.parts.map((part, pi) => (
        <div key={pi} className="card ib-group">
          <div className="ib-instr">{part.title} <span>{part.titleEn}</span></div>
          {part.scenario && <p className="ig-scenario">{part.scenario}</p>}
          {part.prompts.map((p, i) => {
            const k = `${pi}-${i}`
            return (
              <div key={k} className="ig-speak">
                <div className="ig-speak-q"><span className="ig-speak-n">{i + 1}</span><b>{p.q}</b><Say text={p.q} /></div>
                {p.en && <div className="ig-speak-en">{p.en}</div>}
                <button className="ib-linkbtn" onClick={() => setShown(v => ({ ...v, [k]: !v[k] }))}>{shown[k] ? '隐藏' : '参考答案'} Model answer</button>
                {shown[k] && <div className="ig-model"><span>{p.model}</span><Say text={p.model} /></div>}
              </div>
            )
          })}
        </div>
      ))}
      <p className="helper">Say each answer out loud before you open the model. Change the details so they are true for you.</p>
    </>
  )
}

// ---------------------------------------------------------------- 自我评估 Self-assessment
function SelfCheck({ ch, s }) {
  const key = `mandalink_igcse_self_${ch.id}`
  const [ticks, setTicks] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} } })
  const n = s.items.filter((_, i) => ticks[i]).length
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(ticks)) } catch {}
    if (n) saveProgress(ch.id, s.id, n, s.items.length)
  }, [ticks])
  return (
    <div className="card ib-group">
      <div className="ib-instr">我能…… <span>Tick what you can do now</span></div>
      <ul className="ig-self">
        {s.items.map(([zh, en], i) => (
          <li key={i}>
            <label><input type="checkbox" checked={!!ticks[i]} onChange={e => setTicks(t => ({ ...t, [i]: e.target.checked }))} />
              <span><b>{zh}</b><em>{en}</em></span></label>
          </li>
        ))}
      </ul>
      <div className="ib-score">{n} / {s.items.length}</div>
      {n < s.items.length && <p className="helper">Anything not ticked yet? Go back to <Link to={`/igcse/${ch.id}/learn`}>the words and grammar</Link> for it.</p>}
    </div>
  )
}
