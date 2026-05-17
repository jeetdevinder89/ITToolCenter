
import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { SiteFooter, SiteHeader } from './components/SiteChrome'

type ToolKey = 'json' | 'base64' | 'uuid' | 'hash' | 'jwt' | 'regex' | 'password'
type ViewMode = 'simple' | 'expert'
type BrandTone = 'apple' | 'cyber' | 'fintech'

type ToolDefinition = {
	key: ToolKey
	title: string
	category: string
	summary: string
	badge: string
}

type RegexMatch = {
	value: string
	index: number
	groups: string[]
}

const toolCatalog: ToolDefinition[] = [
	{ key: 'json', title: 'JSON Formatter', category: 'Developer', summary: 'Fix and beautify JSON quickly.', badge: 'Live now' },
	{ key: 'base64', title: 'Base64 Encoder', category: 'Data', summary: 'Encode and decode Base64 safely.', badge: 'Live now' },
	{ key: 'uuid', title: 'UUID Generator', category: 'Utility', summary: 'Create multiple UUID v4 values.', badge: 'Live now' },
	{ key: 'hash', title: 'Hash Generator', category: 'Security', summary: 'Generate SHA hashes instantly.', badge: 'Live now' },
	{ key: 'jwt', title: 'JWT Decoder', category: 'Security', summary: 'Decode token header and payload.', badge: 'Live now' },
	{ key: 'regex', title: 'Regex Tester', category: 'Developer', summary: 'Test regex and inspect matches.', badge: 'Live now' },
	{ key: 'password', title: 'Password Generator', category: 'Security', summary: 'Generate strong passwords.', badge: 'Live now' },
]

const upcomingTools = ['DNS lookup', 'SSL checker', 'Header analyzer', 'WHOIS lookup', 'Subnet calculator', 'Webhook inspector']

const toolIcons: Record<ToolKey, string> = {
	json: 'JS',
	base64: '64',
	uuid: 'ID',
	hash: 'HS',
	jwt: 'TK',
	regex: 'RX',
	password: 'PW',
}

const toolIconTone: Record<ToolKey, 'developer' | 'data' | 'utility' | 'security'> = {
	json: 'developer',
	base64: 'data',
	uuid: 'utility',
	hash: 'security',
	jwt: 'security',
	regex: 'developer',
	password: 'security',
}

function encodeBase64(value: string): string {
	const bytes = new TextEncoder().encode(value)
	let binary = ''
	bytes.forEach((byte) => {
		binary += String.fromCharCode(byte)
	})
	return btoa(binary)
}

function decodeBase64(value: string): string {
	const normalized = value.replace(/\s+/g, '')
	const binary = atob(normalized)
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
	return new TextDecoder().decode(bytes)
}

function normalizeBase64Url(value: string): string {
	const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
	const padding = normalized.length % 4
	return padding === 0 ? normalized : `${normalized}${'='.repeat(4 - padding)}`
}

function toHex(buffer: ArrayBuffer): string {
	return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function decodeJwtSection(value: string): string {
	const decoded = decodeBase64(normalizeBase64Url(value))
	try {
		return JSON.stringify(JSON.parse(decoded), null, 2)
	} catch {
		return decoded
	}
}

function testRegex(pattern: string, flags: string, source: string): { error: string; matches: RegexMatch[] } {
	if (!pattern) {
		return { error: '', matches: [] }
	}

	try {
		const uniqueFlags = Array.from(new Set(flags.split(''))).join('')
		const collectorFlags = uniqueFlags.includes('g') ? uniqueFlags : `${uniqueFlags}g`
		const regex = new RegExp(pattern, collectorFlags)
		const matches: RegexMatch[] = []
		let match = regex.exec(source)

		while (match) {
			matches.push({ value: match[0], index: match.index, groups: match.slice(1) })
			if (match[0] === '') {
				regex.lastIndex += 1
			}
			match = regex.exec(source)
		}

		return { error: '', matches }
	} catch (error) {
		return { error: error instanceof Error ? error.message : 'Invalid regular expression.', matches: [] }
	}
}

function randomInt(max: number): number {
	const values = new Uint32Array(1)
	crypto.getRandomValues(values)
	return values[0] % max
}

function buildPassword(length: number, options: Record<string, boolean>): string {
	const charsets = [
		{ enabled: options.lowercase, chars: 'abcdefghijklmnopqrstuvwxyz' },
		{ enabled: options.uppercase, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
		{ enabled: options.numbers, chars: '0123456789' },
		{ enabled: options.symbols, chars: '!@#$%^&*()_+-=[]{}<>?' },
	].filter((item) => item.enabled)

	if (charsets.length === 0) {
		return ''
	}

	const mandatory = charsets.map((item) => item.chars[randomInt(item.chars.length)])
	const pool = charsets.map((item) => item.chars).join('')
	const rest = Array.from({ length: Math.max(length - mandatory.length, 0) }, () => pool[randomInt(pool.length)])
	const merged = [...mandatory, ...rest]

	for (let index = merged.length - 1; index > 0; index -= 1) {
		const swap = randomInt(index + 1)
		const current = merged[index]
		merged[index] = merged[swap]
		merged[swap] = current
	}

	return merged.join('').slice(0, length)
}

function App() {
	const [viewMode, setViewMode] = useState<ViewMode>('simple')
	const [brandTone, setBrandTone] = useState<BrandTone>('cyber')
	const [activeTool, setActiveTool] = useState<ToolKey>('json')
	const [showBackToTop, setShowBackToTop] = useState(false)
	const [toolQuery, setToolQuery] = useState('')
	const [quickOpen, setQuickOpen] = useState(false)
	const [quickIndex, setQuickIndex] = useState(0)
	const [hintPulse, setHintPulse] = useState(true)
	const searchInputRef = useRef<HTMLInputElement | null>(null)

	const [jsonInput, setJsonInput] = useState('{"service":"ittoolcenter","status":"ok"}')
	const [jsonOutput, setJsonOutput] = useState('')
	const [jsonError, setJsonError] = useState('')

	const [base64Input, setBase64Input] = useState('ITToolCenter makes utility tasks quick.')
	const [base64Mode, setBase64Mode] = useState<'encode' | 'decode'>('encode')

	const [uuidCount, setUuidCount] = useState(3)
	const [uuidList, setUuidList] = useState<string[]>([])

	const [hashInput, setHashInput] = useState('deploy-2026-check')
	const [hashAlgorithm, setHashAlgorithm] = useState<'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512'>('SHA-256')
	const [hashOutput, setHashOutput] = useState('')
	const [hashError, setHashError] = useState('')

	const [jwtInput, setJwtInput] = useState('')
	const [regexPattern, setRegexPattern] = useState('\\b[A-Z]{2,}\\b')
	const [regexFlags, setRegexFlags] = useState('g')
	const [regexSource, setRegexSource] = useState('API status is OK, CDN is WIP.')

	const [passwordLength, setPasswordLength] = useState(18)
	const [passwordOptions, setPasswordOptions] = useState({ lowercase: true, uppercase: true, numbers: true, symbols: true })
	const [passwordValue, setPasswordValue] = useState('')

	const filteredTools = useMemo(() => {
		const query = toolQuery.trim().toLowerCase()
		if (!query) {
			return toolCatalog
		}

		return toolCatalog.filter((tool) => {
			return tool.title.toLowerCase().includes(query) || tool.category.toLowerCase().includes(query) || tool.summary.toLowerCase().includes(query)
		})
	}, [toolQuery])

	const activeToolMeta = useMemo(() => toolCatalog.find((tool) => tool.key === activeTool) ?? toolCatalog[0], [activeTool])

	const base64Result = useMemo(() => {
		if (!base64Input) {
			return { output: '', error: '' }
		}

		try {
			return { output: base64Mode === 'encode' ? encodeBase64(base64Input) : decodeBase64(base64Input), error: '' }
		} catch (error) {
			return { output: '', error: error instanceof Error ? error.message : 'Unable to process Base64.' }
		}
	}, [base64Input, base64Mode])

	const jwtResult = useMemo(() => {
		if (!jwtInput.trim()) {
			return { error: '', header: '', payload: '', signature: '' }
		}

		const parts = jwtInput.trim().split('.')
		if (parts.length < 2) {
			return { error: 'JWT must contain header and payload.', header: '', payload: '', signature: '' }
		}

		try {
			return {
				error: '',
				header: decodeJwtSection(parts[0]),
				payload: decodeJwtSection(parts[1]),
				signature: parts[2] || '(missing signature)',
			}
		} catch (error) {
			return { error: error instanceof Error ? error.message : 'Unable to decode JWT.', header: '', payload: '', signature: '' }
		}
	}, [jwtInput])

	const regexResult = useMemo(() => testRegex(regexPattern, regexFlags, regexSource), [regexPattern, regexFlags, regexSource])

	const panelHint = viewMode === 'simple'
		? 'Simple mode: plain labels and guided workflow.'
		: 'Expert mode: faster, compact flow for technical users.'

	const commandHint = 'Press / to focus search. Press Ctrl/Cmd + K for quick switch.'

	useEffect(() => {
		const count = Math.min(12, Math.max(1, uuidCount))
		setUuidCount(count)
		setUuidList(Array.from({ length: count }, () => crypto.randomUUID()))
	}, [])

	useEffect(() => {
		setPasswordValue(buildPassword(passwordLength, passwordOptions))
	}, [passwordLength, passwordOptions])

	useEffect(() => {
		let cancelled = false

		async function generateHash() {
			if (!hashInput.trim()) {
				setHashOutput('')
				setHashError('Enter text to hash.')
				return
			}

			if (!crypto?.subtle) {
				setHashOutput('')
				setHashError('Web Crypto unavailable.')
				return
			}

			try {
				const data = new TextEncoder().encode(hashInput)
				const digest = await crypto.subtle.digest(hashAlgorithm, data)
				if (!cancelled) {
					setHashOutput(toHex(digest))
					setHashError('')
				}
			} catch (error) {
				if (!cancelled) {
					setHashOutput('')
					setHashError(error instanceof Error ? error.message : 'Unable to generate hash.')
				}
			}
		}

		void generateHash()

		return () => {
			cancelled = true
		}
	}, [hashInput, hashAlgorithm])

	useEffect(() => {
		if (!quickOpen) {
			return
		}

		setQuickIndex(0)
	}, [quickOpen, toolQuery])

	useEffect(() => {
		const timer = window.setTimeout(() => setHintPulse(false), 3600)
		return () => window.clearTimeout(timer)
	}, [])

	useEffect(() => {
		function isEditableTarget(target: EventTarget | null): boolean {
			if (!(target instanceof HTMLElement)) {
				return false
			}

			const tag = target.tagName.toLowerCase()
			return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
		}

		function onKeyDown(event: KeyboardEvent) {
			const isMetaK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'

			if (isMetaK) {
				event.preventDefault()
				setQuickOpen(true)
				setTimeout(() => searchInputRef.current?.focus(), 0)
				return
			}

			if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isEditableTarget(event.target)) {
				event.preventDefault()
				searchInputRef.current?.focus()
				return
			}

			if (!quickOpen) {
				return
			}

			if (event.key === 'Escape') {
				event.preventDefault()
				setQuickOpen(false)
				return
			}

			if (filteredTools.length === 0) {
				return
			}

			if (event.key === 'ArrowDown') {
				event.preventDefault()
				setQuickIndex((current) => (current + 1) % filteredTools.length)
				return
			}

			if (event.key === 'ArrowUp') {
				event.preventDefault()
				setQuickIndex((current) => (current - 1 + filteredTools.length) % filteredTools.length)
				return
			}

			if (event.key === 'Enter') {
				event.preventDefault()
				const picked = filteredTools[quickIndex]
				if (picked) {
					setActiveTool(picked.key)
					setQuickOpen(false)
				}
			}
		}

		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [filteredTools, quickIndex, quickOpen])

	useEffect(() => {
		function onScroll() {
			setShowBackToTop(window.scrollY > 340)
		}

		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	function togglePasswordOption(option: keyof typeof passwordOptions) {
		setPasswordOptions((current) => ({ ...current, [option]: !current[option] }))
	}

	function generateUuidBatch(count: number) {
		const safeCount = Math.min(12, Math.max(1, count))
		setUuidCount(safeCount)
		setUuidList(Array.from({ length: safeCount }, () => crypto.randomUUID()))
	}

	function formatJson(pretty: boolean) {
		try {
			const parsed = JSON.parse(jsonInput)
			setJsonOutput(pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed))
			setJsonError('')
		} catch (error) {
			setJsonOutput('')
			setJsonError(error instanceof Error ? error.message : 'Invalid JSON payload.')
		}
	}

	async function copyText(value: string) {
		if (!value || !navigator.clipboard) {
			return
		}
		await navigator.clipboard.writeText(value)
	}

	function renderToolPanel() {
		if (activeTool === 'json') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header">
						<div>
							<p className="eyebrow">Live tool</p>
							<h3>JSON Formatter</h3>
						</div>
						<div className="inline-actions">
							<button className="primary-button" onClick={() => formatJson(true)}>Prettify</button>
							<button className="secondary-button" onClick={() => formatJson(false)}>Minify</button>
						</div>
					</div>
					<p className="assist-text">{panelHint}</p>
					<div className="workspace-grid">
						<label className="control-group"><span>Input JSON</span><textarea value={jsonInput} onChange={(event) => setJsonInput(event.target.value)} rows={14} /></label>
						<label className="control-group"><span>Output</span><textarea value={jsonOutput} readOnly rows={14} /></label>
					</div>
					<p className={jsonError ? 'feedback feedback-error' : 'feedback'}>{jsonError || 'Formatting happens locally in your browser.'}</p>
				</section>
			)
		}

		if (activeTool === 'base64') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header">
						<div><p className="eyebrow">Live tool</p><h3>Base64 Encoder / Decoder</h3></div>
						<div className="segmented-control" role="tablist" aria-label="Base64 mode">
							<button className={base64Mode === 'encode' ? 'segment segment-active' : 'segment'} onClick={() => setBase64Mode('encode')}>Encode</button>
							<button className={base64Mode === 'decode' ? 'segment segment-active' : 'segment'} onClick={() => setBase64Mode('decode')}>Decode</button>
						</div>
					</div>
					<p className="assist-text">{panelHint}</p>
					<div className="workspace-grid">
						<label className="control-group"><span>{base64Mode === 'encode' ? 'Plain text' : 'Base64 input'}</span><textarea value={base64Input} onChange={(event) => setBase64Input(event.target.value)} rows={12} /></label>
						<label className="control-group"><span>{base64Mode === 'encode' ? 'Encoded output' : 'Decoded output'}</span><textarea value={base64Result.output} readOnly rows={12} /></label>
					</div>
					<div className="result-toolbar">
						<p className={base64Result.error ? 'feedback feedback-error' : 'feedback'}>{base64Result.error || 'Supports UTF-8 content.'}</p>
						<button className="secondary-button" onClick={() => void copyText(base64Result.output)}>Copy output</button>
					</div>
				</section>
			)
		}

		if (activeTool === 'uuid') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header">
						<div><p className="eyebrow">Live tool</p><h3>UUID Generator</h3></div>
						<div className="inline-actions">
							<label className="inline-field">
								<span>Count</span>
								<input type="number" min={1} max={12} value={uuidCount} onChange={(event) => setUuidCount(Math.min(12, Math.max(1, Number(event.target.value) || 1)))} />
							</label>
							<button className="primary-button" onClick={() => generateUuidBatch(uuidCount)}>Generate</button>
						</div>
					</div>
					<p className="assist-text">{panelHint}</p>
					<div className="result-stack">
						{uuidList.map((uuid) => (
							<article className="result-row" key={uuid}><code>{uuid}</code><button className="ghost-button" onClick={() => void copyText(uuid)}>Copy</button></article>
						))}
					</div>
				</section>
			)
		}

		if (activeTool === 'hash') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header">
						<div><p className="eyebrow">Live tool</p><h3>Hash Generator</h3></div>
						<label className="inline-field">
							<span>Algorithm</span>
							<select value={hashAlgorithm} onChange={(event) => setHashAlgorithm(event.target.value as typeof hashAlgorithm)}>
								<option value="SHA-1">SHA-1</option>
								<option value="SHA-256">SHA-256</option>
								<option value="SHA-384">SHA-384</option>
								<option value="SHA-512">SHA-512</option>
							</select>
						</label>
					</div>
					<p className="assist-text">{panelHint}</p>
					<div className="workspace-grid workspace-grid--single-output">
						<label className="control-group"><span>Input text</span><textarea value={hashInput} onChange={(event) => setHashInput(event.target.value)} rows={10} /></label>
						<div className="output-card"><span>Digest</span><code className="multiline-code">{hashOutput || 'Hash will appear here.'}</code></div>
					</div>
					<div className="result-toolbar">
						<p className={hashError ? 'feedback feedback-error' : 'feedback'}>{hashError || 'Generated with Web Crypto API.'}</p>
						<button className="secondary-button" onClick={() => void copyText(hashOutput)}>Copy digest</button>
					</div>
				</section>
			)
		}

		if (activeTool === 'jwt') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header"><div><p className="eyebrow">Live tool</p><h3>JWT Decoder</h3></div></div>
					<p className="assist-text">{panelHint}</p>
					<label className="control-group"><span>JWT token</span><textarea value={jwtInput} onChange={(event) => setJwtInput(event.target.value)} rows={6} placeholder="Paste JWT token" /></label>
					<p className={jwtResult.error ? 'feedback feedback-error' : 'feedback'}>{jwtResult.error || 'Header and payload are decoded locally.'}</p>
					<div className="workspace-grid">
						<div className="output-card"><span>Header</span><pre>{jwtResult.header || 'Decoded header will appear here.'}</pre></div>
						<div className="output-card"><span>Payload</span><pre>{jwtResult.payload || 'Decoded payload will appear here.'}</pre></div>
					</div>
					<div className="output-card output-card--signature"><span>Signature</span><code className="multiline-code">{jwtResult.signature || 'Signature section will appear here.'}</code></div>
				</section>
			)
		}

		if (activeTool === 'regex') {
			return (
				<section className="tool-panel-card">
					<div className="tool-panel-card__header">
						<div><p className="eyebrow">Live tool</p><h3>Regex Tester</h3></div>
						<label className="inline-field"><span>Flags</span><input value={regexFlags} onChange={(event) => setRegexFlags(event.target.value)} /></label>
					</div>
					<p className="assist-text">{panelHint}</p>
					<div className="workspace-grid">
						<label className="control-group"><span>Pattern</span><input value={regexPattern} onChange={(event) => setRegexPattern(event.target.value)} /></label>
						<label className="control-group"><span>Test text</span><textarea value={regexSource} onChange={(event) => setRegexSource(event.target.value)} rows={10} /></label>
					</div>
					<p className={regexResult.error ? 'feedback feedback-error' : 'feedback'}>{regexResult.error || `${regexResult.matches.length} matches found.`}</p>
					<div className="result-stack">
						{regexResult.matches.length === 0 && !regexResult.error ? <div className="empty-result">No matches for current pattern.</div> : null}
						{regexResult.matches.map((match, index) => (
							<article className="result-row result-row--stacked" key={`${match.index}-${index}`}>
								<strong>Match {index + 1}</strong>
								<code>{match.value || '(empty match)'}</code>
								<span>Index: {match.index}</span>
								<span>Groups: {match.groups.length > 0 ? match.groups.join(' | ') : 'None'}</span>
							</article>
						))}
					</div>
				</section>
			)
		}

		return (
			<section className="tool-panel-card">
				<div className="tool-panel-card__header">
					<div><p className="eyebrow">Live tool</p><h3>Password Generator</h3></div>
					<button className="primary-button" onClick={() => setPasswordValue(buildPassword(passwordLength, passwordOptions))}>Generate</button>
				</div>
				<p className="assist-text">{panelHint}</p>
				<div className="controls-row controls-row--dense">
					<label className="inline-field">
						<span>Length</span>
						<input type="number" min={8} max={64} value={passwordLength} onChange={(event) => setPasswordLength(Math.min(64, Math.max(8, Number(event.target.value) || 8)))} />
					</label>
					<button className={passwordOptions.lowercase ? 'toggle toggle-active' : 'toggle'} onClick={() => togglePasswordOption('lowercase')}>Lowercase</button>
					<button className={passwordOptions.uppercase ? 'toggle toggle-active' : 'toggle'} onClick={() => togglePasswordOption('uppercase')}>Uppercase</button>
					<button className={passwordOptions.numbers ? 'toggle toggle-active' : 'toggle'} onClick={() => togglePasswordOption('numbers')}>Numbers</button>
					<button className={passwordOptions.symbols ? 'toggle toggle-active' : 'toggle'} onClick={() => togglePasswordOption('symbols')}>Symbols</button>
				</div>
				<div className="output-card output-card--signature"><span>Generated password</span><code className="multiline-code">{passwordValue || 'Enable at least one character set.'}</code></div>
				<div className="result-toolbar">
					<p className={!passwordValue ? 'feedback feedback-error' : 'feedback'}>{passwordValue ? 'Balanced based on selected rules.' : 'Enable at least one character set.'}</p>
					<button className="secondary-button" onClick={() => void copyText(passwordValue)}>Copy password</button>
				</div>
			</section>
		)
	}

	return (
		<main className="app-shell" data-tone={brandTone}>
			<SiteHeader homeToneLabel="Premium operations toolkit" />

			<section className="hero-panel">
				<div className="hero-grid">
					<div className="hero-copy fade-rise" style={{ animationDelay: '40ms' }}>
						<p className="eyebrow">Built for beginners and specialists</p>
						<h2>Professional utility desk with editorial-grade layout.</h2>
						<p className="lead">Designed like a premium SaaS homepage, but focused on practical tooling. Every control is direct enough for a layman and precise enough for technical specialists.</p>

						<div className="hero-actions">
							<a className="primary-button" href="#workspace">Start now</a>
							<a className="secondary-button" href="#roadmap">See next premium tools</a>
						</div>

						<div className="top-utility">
							<div className="mode-switch" role="tablist" aria-label="Display mode">
								<button className={viewMode === 'simple' ? 'mode-chip mode-chip-active' : 'mode-chip'} onClick={() => setViewMode('simple')}>Simple mode</button>
								<button className={viewMode === 'expert' ? 'mode-chip mode-chip-active' : 'mode-chip'} onClick={() => setViewMode('expert')}>Expert mode</button>
							</div>
							<div className="mode-switch" role="tablist" aria-label="Brand tone">
								<button className={brandTone === 'apple' ? 'mode-chip mode-chip-active' : 'mode-chip'} onClick={() => setBrandTone('apple')}>Apple-clean</button>
								<button className={brandTone === 'cyber' ? 'mode-chip mode-chip-active' : 'mode-chip'} onClick={() => setBrandTone('cyber')}>Cyber-ops</button>
								<button className={brandTone === 'fintech' ? 'mode-chip mode-chip-active' : 'mode-chip'} onClick={() => setBrandTone('fintech')}>Fintech-enterprise</button>
							</div>
							<p>{viewMode === 'simple' ? 'Guided labels and plain instructions for easy understanding.' : 'Compact layout and fast controls for specialist operation.'}</p>
						</div>

						<div className="metrics-row">
							<article><strong>{toolCatalog.length}</strong><span>Working tools today</span></article>
							<article><strong>Client-side</strong><span>Fast output with no external dependency</span></article>
							<article><strong>{activeToolMeta.title}</strong><span>Current active tool</span></article>
						</div>

						<div className="quick-steps">
							<span className="step-chip">1. Pick tool</span>
							<span className="step-chip">2. Enter input</span>
							<span className="step-chip">3. Copy result</span>
						</div>
					</div>

					<aside className="signal-board fade-rise" style={{ animationDelay: '120ms' }} aria-label="Platform summary">
						<div className="signal-board__header">
							<span>Platform snapshot</span>
							<span className="signal-pill">Premium layout</span>
						</div>
						<div className="signal-stack">
							<article><p>Audience</p><strong>Layman friendly and specialist-ready</strong></article>
							<article><p>Experience</p><strong>Searchable catalog with one-panel operation</strong></article>
							<article><p>Scale path</p><strong>Add DNS, SSL, and WHOIS via backend APIs</strong></article>
						</div>
						<div className="terminal-card">
							<div className="terminal-dots" aria-hidden="true"><span /><span /><span /></div>
							<pre><code>{`$ ittoolcenter status
mode: ${viewMode}
active-tool: ${activeToolMeta.title.toLowerCase()}
catalog: ${toolCatalog.length} tools
theme: ${brandTone}`}</code></pre>
						</div>
					</aside>
				</div>
			</section>

			<section className="workspace-section fade-rise" style={{ animationDelay: '170ms' }} id="workspace">
				<div className="command-bar">
					<div className="command-bar__left">
						<span className={`tool-icon tool-icon-strong tool-icon-${toolIconTone[activeToolMeta.key]}`} aria-hidden="true">{toolIcons[activeToolMeta.key]}</span>
						<strong>{activeToolMeta.title}</strong>
						<span>{viewMode === 'simple' ? 'Simple mode' : 'Expert mode'}</span>
					</div>
					<div className="command-bar__right">
						<button className="ghost-button" onClick={() => setQuickOpen(true)}>Quick switch</button>
						<span className={hintPulse ? 'command-hint command-hint-pulse' : 'command-hint'}>{commandHint}</span>
					</div>
				</div>

				<div className="section-heading">
					<p className="eyebrow">Workspace</p>
					<h3>Premium command center</h3>
					<p>Cleaner navigation rail on the left, focused operation panel on the right.</p>
				</div>

				<div className="workspace-layout">
					<aside className="tool-list" id="catalog" aria-label="Tool catalog">
						<div className="tool-list-head fade-rise" style={{ animationDelay: '220ms' }}>
							<label className="search-field">
								<span>Find a tool</span>
								<input ref={searchInputRef} type="text" value={toolQuery} onChange={(event) => setToolQuery(event.target.value)} placeholder="Search by name, category, or purpose" />
							</label>
						</div>

						{filteredTools.length === 0 ? <div className="empty-tool-list">No tools match your search.</div> : null}

						{filteredTools.map((tool, index) => (
							<button className={tool.key === activeTool ? 'tool-card tool-card-active fade-rise' : 'tool-card fade-rise'} style={{ animationDelay: `${260 + index * 45}ms` }} key={tool.key} onClick={() => setActiveTool(tool.key)}>
								<div className="tool-card__top"><span>{tool.category}</span><strong>{tool.badge}</strong></div>
								<div className="tool-card__identity">
									<span className={`tool-icon tool-icon-${toolIconTone[tool.key]}`} aria-hidden="true">{toolIcons[tool.key]}</span>
									<h4>{tool.title}</h4>
								</div>
								<p>{tool.summary}</p>
							</button>
						))}
					</aside>

					<div className="tool-panel fade-rise" style={{ animationDelay: '220ms' }}>{renderToolPanel()}</div>
				</div>
			</section>

			<section className="roadmap-section fade-rise" style={{ animationDelay: '250ms' }} id="roadmap">
				<div className="roadmap-copy">
					<p className="eyebrow">Next premium tools</p>
					<h3>Backend-powered diagnostics to add next</h3>
					<p>The current release is local-first and fast. Add these server-backed tools for deeper operational checks.</p>
				</div>
				<div className="roadmap-list" aria-label="Suggested tools">
					{upcomingTools.map((tool, index) => (
						<span className="roadmap-pill fade-rise" style={{ animationDelay: `${300 + index * 55}ms` }} key={tool}>{tool}</span>
					))}
				</div>
			</section>

			<SiteFooter />

			{quickOpen ? (
				<div className="quick-overlay" onClick={() => setQuickOpen(false)}>
					<div className="quick-modal" role="dialog" aria-modal="true" aria-label="Quick switch tools" onClick={(event) => event.stopPropagation()}>
						<div className="quick-modal__head">
							<strong>Quick switch</strong>
							<span>Ctrl/Cmd + K</span>
						</div>
						<div className="quick-list">
							{filteredTools.length === 0 ? <div className="quick-empty">No tools match your search.</div> : null}
							{filteredTools.map((tool, index) => (
								<button
									key={tool.key}
									className={index === quickIndex ? 'quick-item quick-item-active' : 'quick-item'}
									onMouseEnter={() => setQuickIndex(index)}
									onClick={() => {
										setActiveTool(tool.key)
										setQuickOpen(false)
									}}
								>
									<span className={`tool-icon tool-icon-${toolIconTone[tool.key]}`} aria-hidden="true">{toolIcons[tool.key]}</span>
									<div>
										<strong>{tool.title}</strong>
										<span>{tool.category}</span>
									</div>
								</button>
							))}
						</div>
					</div>
				</div>
			) : null}

			{showBackToTop ? (
				<button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">Top</button>
			) : null}
		</main>
	)
}

export default App
