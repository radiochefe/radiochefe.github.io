(() => {
	"use strict";
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => [...r.querySelectorAll(s)];
	const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
	const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
	const EN = {
		"pular": "Skip to content",
		"nav.ouvir": "Listen",
		"nav.recursos": "What it does",
		"nav.instalar": "Install",
		"nav.perguntas": "FAQ",
		"marca": "Radio Chef",
		"baixar.curto": "Download",
		"baixar.longo": "Download Radio Chef",
		"baixar.nota": "For Automobilista 2, on Windows 11 and 10 (64-bit). Free, no sign-up.",
		"baixar.loja": "Get it from Microsoft Store",
		"baixar.direto": "Download from the website",
		"baixar.dif1t": "Microsoft Store:",
		"baixar.dif1": "Installs with no Windows warning, signed by Microsoft. Gets new versions every few days, already tested.",
		"baixar.dif2t": "From the website:",
		"baixar.dif2": "Gets every new version right away. Windows may show a blue warning (or block it, if Smart App Control is on) only because the file has no paid signature.",
		"baixar.dif3": "It is the same program either way, with the same open code. Pick one and stick with it.",
		"hero.linha1": "Your engineer on the radio,",
		"hero.linha2": "talking about",
		"hero.sub": "It follows your race in Automobilista 2 and says only what matters, right when it matters. In English or Portuguese, free and fully offline.",
		"hero.ouvir": "Hear how it sounds",
		"pausar": "Pause animation",
		"painel.alt": "Radio Chef dashboard showing a race at Interlagos: result, best lap and the full classification",
		"ouvir.titulo": "It talks like a real race engineer",
		"ouvir.lead": "Short calls, with the reason before the advice. Press play: that is the program's own voice, with the radio effect and the beep.",
		"ouvir.idioma": "The radio speaks English and Portuguese: you choose in Settings.",
		"ouvir.play": "Play",
		"ouvir.q1": "Lap 6",
		"ouvir.q2": "Lap 9",
		"ouvir.q3": "Lap 11",
		"ouvir.q4": "You",
		"ouvir.q5": "Lap 13",
		"ouvir.q6": "Lap 14",
		"ouvir.f1": "Fuel for eight more laps. You make the finish with one lap to spare.",
		"ouvir.f2": "The car ahead just pitted. Clear track, time to push.",
		"ouvir.f3": "Yellow flag at the Senna S. Careful.",
		"ouvir.f4": "Radio Chef, how many laps to go?",
		"ouvir.f5": "Three laps to go. You are fourth, one and a half seconds behind third.",
		"ouvir.f6": "Box this lap. Four tyres and twelve litres.",
		"av.titulo": "Live",
		"av.noar": "On air",
		"av.sub": "Interlagos, race",
		"av.pos": "Position",
		"av.volta": "Lap",
		"av.comb": "Fuel",
		"av.fechar": "Close",
		"volta.titulo": "It sees the whole track",
		"volta.lead": "It knows where you are, who is behind and which corner comes next. On the straight it talks; in the corner and in a fight it stays quiet.",
		"volta.agora": "Now:",
		"volta.mapa": "Interlagos track map",
		"nav.historico": "Stats",
		"his.titulo": "Everything you've raced, saved",
		"his.lead": "The game shows the result and that's it. Radio Chef saves every session on your PC and builds your profile on its own, no note-taking.",
		"his.l1": "Profile with wins, podiums, poles and positions gained",
		"his.l2": "History of every practice, qualifying and race",
		"his.l3": "Lap times, sectors, fuel and tyres for every lap",
		"his.l4": "Compare laps: where you gain and where you lose time",
		"his.l5": "Your record at every track, with a map of your best lap",
		"his.l6": "Charts and sectors for any driver in the race, not just you",
		"his.l7": "See how much space it uses and clear old months with one click",
		"gra.titulo": "See where the time is",
		"gra.lead": "After the race, the dashboard shows what happened lap by lap, on track and on the car.",
		"gra.t1": "Driver comparison",
		"gra.d1": "The track takes the colour of whoever was faster in each stretch, and the bars say by how much.",
		"gra.t2": "Lap against lap",
		"gra.d2": "Pick two laps and see, corner by corner, where one beat the other.",
		"gra.t3": "Tyres and damage",
		"gra.d3": "Temperature, pressure and life of each tyre, brakes and what broke, on every lap.",
		"gra.t4": "Throttle and brake",
		"gra.d4": "Where you braked and where you got back on the throttle, one lap below the other.",
		"gra.a.pilotos": "Interlagos track map painted with the colour of whoever was faster in each stretch, with the gain in each corner beside it",
		"gra.a.voltas": "Two laps side by side, with the time gained or lost in each corner",
		"gra.a.pneus": "Car seen from above, with the temperature, pressure and life of each tyre",
		"gra.a.pedais": "Throttle and brake chart for two laps, one below the other",
		"his.a1": "Profile",
		"his.a2": "History",
		"his.a3": "Stats",
		"his.t1": "Wins",
		"his.t2": "Podiums",
		"his.t3": "Top 5",
		"his.t4": "Average finish",
		"his.t5": "Poles",
		"his.t6": "Fastest laps",
		"his.t7": "Positions gained",
		"his.t8": "Races",
		"his.g1": "Where you finish",
		"his.g2": "Average position by month",
		"his.exemplo": "Sample data",
		"rec.titulo": "What it keeps an eye on for you",
		"rec.t1": "Fuel",
		"rec.d1": "How much is left, how much you burn per lap, whether you make the finish and how many litres to add in the pits.",
		"rec.t2": "Tyres and brakes",
		"rec.d2": "Temperature, wear, how long the tyres will last and whether the brakes reach the corner cold.",
		"rec.t3": "Rivals",
		"rec.d3": "Who is closing in, who pitted, who retired. In multiclass, it warns you about faster cars coming through.",
		"rec.t4": "Pit and strategy",
		"rec.d4": "When to stop, where you rejoin, the countdown to the pit entry and the speed limit.",
		"rec.t5": "Flags and penalties",
		"rec.d5": "Yellow with the location, blue, drive-through and track limit warnings.",
		"rec.t6": "Pace and corners",
		"rec.d6": "Best lap, sectors and the name of every corner on a guided lap.",
		"cmd.titulo": "Ask whenever you want",
		"cmd.lead": "Say \"Radio Chef\" or press a button on your wheel, then ask. It understands you without internet.",
		"cmd.c1": "\"Fuel\"",
		"cmd.c2": "\"How many laps to go?\"",
		"cmd.c3": "\"Car ahead\"",
		"cmd.c4": "\"How are the tyres?\"",
		"cmd.c5": "\"Strategy\"",
		"cmd.c6": "\"Guided lap\"",
		"cmd.c7": "\"Stop\" (and it goes quiet)",
		"cal.titulo": "And it stays quiet when it should",
		"cal.lead": "If a friend starts talking on Discord, it stops and waits. At the start, in a fight and mid-corner, it only speaks if it is urgent.",
		"cal.amigo": "Friend on Discord",
		"pro.l1": "Free.",
		"pro.l2": "No internet.",
		"pro.l3": "Your races stay on your PC.",
		"pro.lead": "No account and no ads. Your races, recordings and reports stay on your computer. Once a day the program just says it is in use: a random number, the version and whether it came from the Store or the website. You can turn that off.",
		"ins.titulo": "Ready in three steps",
		"ins.t1": "Download and install",
		"ins.d1": "Everything is included: the voice, speech recognition and the dashboard. Nothing else to install, no admin rights needed.",
		"ins.t2": "Downloaded directly and Windows warned you?",
		"ins.d2": "The Microsoft Store version has no warning. With the direct download, Windows shows a blue warning: click \"More info\" and then \"Run anyway\". If it says \"Smart App Control blocked\", install from the Store.",
		"ins.t3": "Turn on telemetry in the game",
		"ins.d3": "In Automobilista 2: Options, System, Shared Memory, \"Project CARS 2\". Open Radio Chef, press \"Turn on the radio\" and hit the track.",
		"faq.titulo": "Frequently asked questions",
		"faq.p1": "Which games work?",
		"faq.r1": "Automobilista 2 for now. Other sims may come later.",
		"faq.p2": "Does it run on 32-bit Windows?",
		"faq.r2": "No. Automobilista 2 is 64-bit only, so the radio is too. 64-bit Windows 11 and Windows 10 work.",
		"faq.p3": "Does it need internet?",
		"faq.r3": "No. The voice and command recognition run on your PC. Internet is only used to download updates, to count how many computers use the program (you can turn both off) and to send feedback, if you want to.",
		"faq.p4": "Does it hurt game performance?",
		"faq.r4": "It runs at low priority and uses very little CPU, so it does not steal frames from the game.",
		"faq.p5": "Do I need a headset?",
		"faq.r5": "It is recommended: with headphones and a mic, the microphone does not pick up the game or your friends and commands work better.",
		"faq.p6": "My antivirus complained. Is it safe?",
		"faq.r6": "From the Microsoft Store, Radio Chef comes signed by Microsoft and has passed its review: it installs with no warning. The direct download from the website has no paid signature, so it sometimes gets false alarms. It is the same program either way, the code is open and every release has its checksum published on the download page.",
		"faq.p7": "I found a bug. How do I report it?",
		"faq.r7": "From the Feedback screen in the program: write it, check what is sent and click Send. No sign-up, no account.",
		"fim.titulo": "Let's hit the track",
		"rod.feito": "Made in Brazil, by sim racers.",
		"rod.creditos": "Voice: Piper · Speech recognition: Vosk.",
		"rod.frase": "Your race engineer on the radio, during your Automobilista 2 races. In English or Portuguese, free and offline.",
		"rod.store": "Microsoft Store",
		"rod.direto": "Download directly",
		"rod.site": "On this site",
		"rod.projeto": "Project",
		"rod.versoes": "Releases and what's new",
		"rod.seguranca": "Security",
		"rod.problema": "Report a problem",
		"rod.topo": "Back to top",
		"rod.codigo": "Code on GitHub",
		"rod.privacidade": "Privacy"
	};
	const TXT = {
		pt: {
			assuntos: [
				"combustível",
				"pneus",
				"box",
				"rivais",
				"bandeiras",
				"estratégia"
			],
			voce: "Você",
			radio: "Rádio Chefe",
			volta: "Volta",
			pausar: "Pausar animação",
			retomar: "Retomar animação",
			perguntas: {
				1: "Combustível",
				5: "Quantas voltas faltam?"
			},
			tags: {
				resposta: "RESPOSTA",
				urgente: "URGENTE",
				box: "BOX E ESTRATÉGIA",
				rivais: "RIVAIS"
			},
			baloes: {
				amarela: "Bandeira amarela no S do Senna. Cuidado.",
				classe: "Carro mais rápido chegando, de outra classe.",
				setor: "Melhorou o setor dois, dois décimos.",
				box: "Box nesta volta. Lembra do limitador.",
				reta: "Reta dos boxes"
			},
			mini: {
				voltas: "voltas",
				gap: "s para o da frente",
				box: "Box em",
				boxAgora: "Box!",
				bandeiras: [
					"Amarela no S do Senna",
					"Azul: carro mais rápido atrás",
					"Verde: pista livre"
				]
			}
		},
		en: {
			assuntos: [
				"fuel",
				"tyres",
				"pit stops",
				"rivals",
				"flags",
				"strategy"
			],
			voce: "You",
			radio: "Radio Chef",
			volta: "Lap",
			pausar: "Pause animation",
			retomar: "Play animation",
			perguntas: {
				1: "Fuel",
				5: "How many laps to go?"
			},
			tags: {
				resposta: "ANSWER",
				urgente: "URGENT",
				box: "PIT AND STRATEGY",
				rivais: "RIVALS"
			},
			baloes: {
				amarela: "Yellow flag at the Senna S. Careful.",
				classe: "Faster car coming, different class.",
				setor: "Sector two improved, two tenths.",
				box: "Box this lap. Remember the limiter.",
				reta: "Main straight"
			},
			mini: {
				voltas: "laps",
				gap: "s to the car ahead",
				box: "Box in",
				boxAgora: "Box!",
				bandeiras: [
					"Yellow at the Senna S",
					"Blue: faster car behind",
					"Green: track clear"
				]
			}
		}
	};
	const COR_TAG = {
		resposta: "#3b82f6",
		urgente: "#f5c400",
		box: "#ff6a3d",
		rivais: "#b48cff"
	};
	const PT = {};
	$$("[data-i18n]").forEach((el) => {
		PT[el.dataset.i18n] = el.textContent;
	});
	$$("[data-i18n-alt]").forEach((el) => {
		PT[el.dataset.i18nAlt] = el.alt;
	});
	$$("[data-i18n-aria]").forEach((el) => {
		PT[el.dataset.i18nAria] = el.getAttribute("aria-label");
	});
	const PT_TITULO = document.title;
	let idioma = "pt";
	const num = (v, casas = 1) => v.toFixed(casas).replace(".", idioma === "pt" ? "," : ".");
	const formatarConta = (b, v) => (b.dataset.sinal ? "+" : "") + num(v, +(b.dataset.casas || 0));
	function aplicarIdioma(l) {
		idioma = l;
		const d = l === "en" ? EN : PT;
		$$("[data-i18n]").forEach((el) => {
			const t = d[el.dataset.i18n];
			if (t != null) el.textContent = t;
		});
		$$("[data-i18n-alt]").forEach((el) => {
			const t = d[el.dataset.i18nAlt];
			if (t) el.alt = t;
		});
		$$("[data-i18n-aria]").forEach((el) => {
			const t = d[el.dataset.i18nAria];
			if (t) el.setAttribute("aria-label", t);
		});
		$$("[data-mini]").forEach((el) => {
			el.textContent = TXT[l].mini[el.dataset.mini];
		});
		$$("[data-conta]").forEach((b) => {
			b.textContent = formatarConta(b, parseFloat(b.dataset.conta));
		});
		$$(".gra-palco img").forEach((im) => {
			im.src = `assets/${l === "en" ? "en/" : ""}grafico-${im.dataset.foto}.webp`;
		});
		document.documentElement.lang = l === "en" ? "en" : "pt-BR";
		document.title = l === "en" ? "Radio Chef: voice race engineer for Automobilista 2" : PT_TITULO;
		$$(".idioma button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
		$(".aviso-idioma").hidden = l !== "en";
		porAssunto(TXT[l].assuntos[iAssunto % TXT[l].assuntos.length]);
		$("span", botaoPausar).textContent = pausado ? TXT[l].retomar : TXT[l].pausar;
		try {
			localStorage.setItem("rc-idioma", l);
		} catch {}
		desenharVolta(true);
	}
	$$(".idioma button").forEach((b) => b.addEventListener("click", () => aplicarIdioma(b.dataset.lang)));
	function larguraDe(texto) {
		const el = $("#assunto"), m = el.cloneNode(false);
		m.removeAttribute("id");
		m.classList.remove("trocando");
		m.style.cssText = "position:absolute;visibility:hidden;width:auto;transition:none";
		m.textContent = texto;
		el.parentNode.appendChild(m);
		const w = m.getBoundingClientRect().width;
		m.remove();
		return w;
	}
	function porAssunto(texto) {
		const el = $("#assunto");
		el.style.width = `${Math.ceil(larguraDe(texto))}px`;
		el.textContent = texto;
	}
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => porAssunto($("#assunto").textContent));
	let iAssunto = 0, pausado = false;
	const assunto = $("#assunto");
	setInterval(() => {
		if (pausado || menosMovimento || document.hidden) return;
		assunto.classList.add("trocando");
		setTimeout(() => {
			iAssunto += 1;
			porAssunto(TXT[idioma].assuntos[iAssunto % TXT[idioma].assuntos.length]);
			assunto.classList.remove("trocando");
		}, 260);
	}, 2400);
	const botaoPausar = $("#pausar");
	botaoPausar.addEventListener("click", () => {
		pausado = !pausado;
		document.body.classList.toggle("pausado", pausado);
		botaoPausar.setAttribute("aria-pressed", String(pausado));
		$("span", botaoPausar).textContent = pausado ? TXT[idioma].retomar : TXT[idioma].pausar;
		ligarVolta();
	});
	const aovivo = $("#aovivo"), chat = $("#av-chat");
	const audio = new Audio();
	audio.preload = "none";
	let tocando = null, msgAtual = null, rodada = 0;
	function abrirAoVivo() {
		aovivo.classList.add("aberto");
	}
	$("#av-fechar").addEventListener("click", () => {
		pararFala();
		aovivo.classList.remove("aberto");
	});
	function balaoChat(tipo, cab, texto, tag) {
		const m = document.createElement("div");
		m.className = `msg ${tipo}${tag === "urgente" ? " urgente" : ""}`;
		if (tag) m.style.setProperty("--tag", COR_TAG[tag]);
		const c = document.createElement("div");
		c.className = "msg-cab";
		c.innerHTML = cab;
		const t = document.createElement("div");
		t.className = "msg-txt";
		if (texto != null) t.textContent = texto;
		m.append(c, t);
		chat.append(m);
		while (chat.children.length > 8) chat.firstElementChild.remove();
		chat.scrollTop = chat.scrollHeight;
		return m;
	}
	function textoAparecendo(caixa, texto) {
		caixa.textContent = "";
		texto.split(" ").forEach((p, i) => {
			const s = document.createElement("span");
			s.textContent = (i ? " " : "") + p;
			s.className = "ainda";
			caixa.append(s);
		});
	}
	function acenderAte(fracao) {
		if (!msgAtual) return;
		const ps = $$(".msg-txt span", msgAtual);
		const n = Math.ceil(ps.length * Math.min(1, Math.max(0, fracao)));
		ps.forEach((s, i) => s.classList.toggle("ainda", i >= n));
	}
	audio.addEventListener("timeupdate", () => {
		if (!audio.duration) return;
		acenderAte((audio.currentTime - .3) / Math.max(.5, audio.duration - .55));
	});
	audio.addEventListener("ended", () => {
		acenderAte(1);
		tocando?.classList.remove("tocando");
		tocando = null;
		msgAtual = null;
	});
	function pararFala() {
		rodada += 1;
		audio.pause();
		acenderAte(1);
		$$(".ouvindo", chat).forEach((o) => o.remove());
		tocando?.classList.remove("tocando");
		tocando = null;
		msgAtual = null;
	}
	function atualizarPainel(li) {
		$("#av-volta").textContent = li.dataset.volta;
		const comb = parseFloat(li.dataset.comb);
		$("#av-comb").textContent = num(comb);
		$("#av-comb-barra").style.width = `${Math.min(100, comb / 35 * 100)}%`;
		$("#av-comb").parentElement.style.color = comb < 3 ? "var(--vermelho)" : "";
	}
	async function falar(li) {
		if (tocando === li) {
			pararFala();
			return;
		}
		pararFala();
		const minha = rodada;
		tocando = li;
		li.classList.add("tocando");
		abrirAoVivo();
		atualizarPainel(li);
		const n = li.dataset.n, T = TXT[idioma];
		const pergunta = T.perguntas[n];
		if (pergunta) {
			const voce = balaoChat("voce", `<span>${T.voce}</span><span class="ouvindo"><i></i><i></i><i></i></span>`, "");
			await esperar(500);
			if (minha !== rodada) return;
			$(".msg-txt", voce).textContent = pergunta;
			chat.scrollTop = chat.scrollHeight;
			await esperar(550);
			$(".ouvindo", voce)?.remove();
			if (minha !== rodada) return;
		}
		const tag = li.dataset.tag;
		msgAtual = balaoChat("radio", `<span>${T.radio}</span><span class="tag">${T.tags[tag]}</span><span>${T.volta} ${li.dataset.volta}</span>`, null, tag);
		textoAparecendo($(".msg-txt", msgAtual), $("p", li).textContent);
		chat.scrollTop = chat.scrollHeight;
		audio.src = idioma === "en" ? li.dataset.audio.replace("assets/", "assets/en/") : li.dataset.audio;
		audio.currentTime = 0;
		audio.play().catch(() => acenderAte(1));
	}
	$$(".fala[data-audio]").forEach((li) => $(".play", li).addEventListener("click", () => falar(li)));
	let pista = null, comprimento = 0, curvasEls = [];
	const linha = $("#pista-linha"), fundo = $("#pista-fundo"), carro = $("#carro"), balao = $("#balao");
	const curvaAtual = $("#curva-atual");
	const FALAS_VOLTA = [
		{
			de: .075,
			ate: .16,
			chave: "amarela"
		},
		{
			de: .33,
			ate: .43,
			chave: "classe"
		},
		{
			de: .62,
			ate: .72,
			chave: "setor"
		},
		{
			de: .86,
			ate: .97,
			chave: "box"
		}
	];
	const DURACAO_VOLTA = 22e3;
	let fase = 0, distancia = menosMovimento ? 1 : 0;
	const PONTOS = 600;
	let pontosPista = [];
	fetch("assets/interlagos.json", { cache: "no-cache" }).then((r) => r.json()).then((dados) => {
		pista = dados;
		fundo.setAttribute("d", dados.d);
		comprimento = fundo.getTotalLength();
		pontosPista = [];
		for (let i = 0; i <= PONTOS; i++) {
			const q = fundo.getPointAtLength(comprimento * i / PONTOS);
			pontosPista.push(`${q.x.toFixed(1)} ${q.y.toFixed(1)}`);
		}
		const g = $("#curvas"), ns = "http://www.w3.org/2000/svg";
		curvasEls = dados.curvas.map((c) => {
			const grupo = document.createElementNS(ns, "g");
			grupo.setAttribute("class", "curva");
			const ponto = document.createElementNS(ns, "circle");
			ponto.setAttribute("class", "curva-ponto");
			ponto.setAttribute("cx", c.x);
			ponto.setAttribute("cy", c.y);
			ponto.setAttribute("r", 6);
			const nome = document.createElementNS(ns, "text");
			nome.setAttribute("class", "curva-nome");
			nome.setAttribute("x", c.tx);
			nome.setAttribute("y", c.ty + 6);
			nome.setAttribute("text-anchor", "middle");
			nome.textContent = c.nome;
			if (c.guia) {
				const guia = document.createElementNS(ns, "path");
				guia.setAttribute("class", "curva-guia");
				guia.setAttribute("d", `M${c.x} ${c.y} H${c.guia}`);
				grupo.append(guia);
			}
			grupo.append(ponto, nome);
			g.append(grupo);
			return {
				el: grupo,
				frac: c.frac,
				nome: c.nome
			};
		});
		desenharVolta(true);
		ligarVolta();
	}).catch(() => {});
	function distanciaNoTempo(f) {
		const r = pista.ritmo;
		if (!r) return f;
		const x = f * (r.length - 1), i = Math.floor(x);
		return i >= r.length - 1 ? 1 : r[i] + (r[i + 1] - r[i]) * (x - i);
	}
	let ultimoBalao = null;
	function desenharVolta(forcar = false) {
		if (!pista) return;
		const p = distancia;
		const pt = fundo.getPointAtLength(Math.min(comprimento * p, comprimento - .01));
		const ate = Math.floor(p * PONTOS);
		linha.setAttribute("d", p <= 0 ? "" : `M${pontosPista.slice(0, ate + 1).join(" L")} L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
		carro.setAttribute("cx", pt.x);
		carro.setAttribute("cy", pt.y);
		let atual = TXT[idioma].baloes.reta;
		curvasEls.forEach((c) => {
			const passou = p >= c.frac;
			c.el.classList.toggle("passou", passou);
			if (passou) atual = c.nome;
		});
		if (p > .985) atual = TXT[idioma].baloes.reta;
		if (curvaAtual.textContent !== atual) curvaAtual.textContent = atual;
		const fala = menosMovimento ? null : FALAS_VOLTA.find((f) => p >= f.de && p <= f.ate);
		const texto = fala ? TXT[idioma].baloes[fala.chave] : "";
		if (texto !== ultimoBalao || forcar) {
			ultimoBalao = texto;
			if (texto) balao.textContent = texto;
			balao.classList.toggle("mostrar", !!texto);
		}
	}
	let voltaVisivel = false, rafVolta = 0, ultimoTs = 0;
	function quadroVolta(ts) {
		const dt = ultimoTs ? Math.min(100, ts - ultimoTs) : 0;
		ultimoTs = ts;
		fase += dt;
		fase %= DURACAO_VOLTA;
		distancia = distanciaNoTempo(fase / DURACAO_VOLTA);
		desenharVolta();
		rafVolta = requestAnimationFrame(quadroVolta);
	}
	function ligarVolta() {
		const deveRodar = pista && voltaVisivel && !pausado && !menosMovimento && !document.hidden;
		if (deveRodar && !rafVolta) {
			ultimoTs = 0;
			rafVolta = requestAnimationFrame(quadroVolta);
		}
		if (!deveRodar && rafVolta) {
			cancelAnimationFrame(rafVolta);
			rafVolta = 0;
		}
	}
	document.addEventListener("visibilitychange", ligarVolta);
	const mini = {
		comb: 8.2,
		gap: 1.8,
		box: 300,
		boxParado: 0,
		bandeira: 0,
		tick: 0,
		pneus: [
			84,
			86,
			81,
			83
		],
		setor: 0
	};
	const pneusEls = $$(".pneu"), setoresEls = $$(".setor");
	const CORES_BANDEIRA = [
		"var(--amarelo)",
		"#3b82f6",
		"var(--verde)"
	];
	let recursosVisivel = false;
	function passoMini() {
		if (!recursosVisivel || pausado || menosMovimento || document.hidden) return;
		mini.tick += 1;
		mini.comb = mini.comb <= 1.2 ? 9.6 : mini.comb - .3;
		$("#m-comb").textContent = num(mini.comb);
		$("#m-comb").style.color = mini.comb < 2 ? "var(--vermelho)" : "";
		$("#m-comb-barra").style.width = `${mini.comb / 10 * 100}%`;
		pneusEls.forEach((el, i) => {
			mini.pneus[i] = Math.max(70, Math.min(100, mini.pneus[i] + Math.round((Math.random() - .45) * 5)));
			el.textContent = `${mini.pneus[i]}°`;
			el.classList.toggle("frio", mini.pneus[i] < 78);
			el.classList.toggle("quente", mini.pneus[i] > 93);
		});
		mini.gap = mini.gap <= .4 ? 2.4 : mini.gap - .1;
		$("#m-gap").textContent = num(mini.gap);
		if (mini.boxParado > 0) {
			mini.boxParado -= 1;
			if (!mini.boxParado) mini.box = 300;
		} else {
			mini.box -= 25;
			if (mini.box <= 0) {
				mini.box = 0;
				mini.boxParado = 2;
			}
		}
		$("#m-box").textContent = mini.box ? String(mini.box) : TXT[idioma].mini.boxAgora;
		$("#m-box-barra").style.width = `${mini.box / 300 * 100}%`;
		if (mini.tick % 3 === 0) {
			mini.bandeira = (mini.bandeira + 1) % 3;
			$("#m-bandeira").style.background = CORES_BANDEIRA[mini.bandeira];
			$("#m-bandeira-txt").textContent = TXT[idioma].mini.bandeiras[mini.bandeira];
		}
		const s = setoresEls[mini.setor];
		s.classList.remove("roxo", "verde", "amarelo");
		const sorteio = Math.random();
		s.classList.add(sorteio < .25 ? "roxo" : sorteio < .7 ? "verde" : "amarelo");
		mini.setor = (mini.setor + 1) % 3;
		if (mini.setor === 0) setTimeout(() => setoresEls.forEach((e) => e.classList.remove("roxo", "verde", "amarelo")), 900);
	}
	setInterval(passoMini, 1e3);
	const abas = $$(".his-abas button"), paineisAba = $$(".his-aba");
	let abaAtual = 0, abaManual = false, historicoVisivel = false, jaMostrou = false;
	function contar() {
		if (menosMovimento) return;
		$$("[data-conta]").forEach((b) => {
			const alvo = parseFloat(b.dataset.conta), t0 = performance.now();
			const passo = (t) => {
				const f = Math.min(1, (t - t0) / 1100);
				b.textContent = formatarConta(b, alvo * (1 - Math.pow(1 - f, 3)));
				if (f < 1) requestAnimationFrame(passo);
			};
			requestAnimationFrame(passo);
		});
	}
	function mostrarAba(i) {
		abaAtual = i;
		abas.forEach((b, j) => b.setAttribute("aria-selected", String(j === i)));
		paineisAba.forEach((pn, j) => pn.classList.toggle("ativa", j === i));
		if (paineisAba[i].dataset.aba === "perfil") contar();
	}
	abas.forEach((b, i) => b.addEventListener("click", () => {
		abaManual = true;
		mostrarAba(i);
	}));
	setInterval(() => {
		if (!historicoVisivel || abaManual || pausado || menosMovimento || document.hidden) return;
		mostrarAba((abaAtual + 1) % abas.length);
	}, 5500);
	const graBotoes = $$(".gra-lista button"), graFotos = $$(".gra-palco img");
	function mostrarGrafico(b) {
		graBotoes.forEach((x) => {
			const e = x === b;
			x.setAttribute("aria-selected", String(e));
			x.tabIndex = e ? 0 : -1;
		});
		graFotos.forEach((im) => im.classList.toggle("ativa", im.dataset.foto === b.dataset.foto));
		$("#gra-foto").setAttribute("aria-labelledby", b.id);
	}
	graBotoes.forEach((b, i) => {
		b.addEventListener("click", () => mostrarGrafico(b));
		b.addEventListener("keydown", (e) => {
			const d = {
				ArrowDown: 1,
				ArrowRight: 1,
				ArrowUp: -1,
				ArrowLeft: -1
			}[e.key];
			if (!d) return;
			e.preventDefault();
			const n = graBotoes[(i + d + graBotoes.length) % graBotoes.length];
			mostrarGrafico(n);
			n.focus();
		});
	});
	const naTela = (el) => {
		const r = el.getBoundingClientRect();
		return r.bottom > 0 && r.top < innerHeight;
	};
	const secVolta = $(".volta"), secRecursos = $(".recursos"), secHistorico = $(".historico");
	function conferirTela() {
		recursosVisivel = naTela(secRecursos);
		historicoVisivel = naTela(secHistorico);
		if (historicoVisivel && !jaMostrou) {
			jaMostrou = true;
			mostrarAba(0);
		}
		const v = naTela(secVolta);
		if (v !== voltaVisivel) {
			voltaVisivel = v;
			ligarVolta();
		}
	}
	const topo = $("#topo");
	const abertura = $(".abertura");
	const janela = $(".vitrine-janela");
	const vitrine = $(".vitrine");
	const falas = $$(".fala");
	const promessa = $$(".promessa-frase span");
	let pedido = false, ultimoY = scrollY;
	function aoRolar() {
		pedido = false;
		conferirTela();
		topo.classList.toggle("rolou", scrollY > 10);
		const y = scrollY;
		if (y < 120 || topo.matches(":focus-within") && document.activeElement.matches(":focus-visible")) topo.classList.remove("escondido");
		else if (y > ultimoY + 4) topo.classList.add("escondido");
		else if (y < ultimoY - 4) topo.classList.remove("escondido");
		ultimoY = y;
		topo.classList.toggle("rolou-cta", abertura.getBoundingClientRect().bottom < innerHeight * .35);
		if (menosMovimento) return;
		const r = vitrine.getBoundingClientRect();
		const prog = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .95)));
		janela.style.setProperty("--p", prog.toFixed(3));
		janela.classList.toggle("pronta", prog >= .995);
		falas.forEach((li) => li.classList.toggle("apareceu", li.getBoundingClientRect().top < innerHeight * .85));
		promessa.forEach((s, i) => s.classList.toggle("apareceu", s.getBoundingClientRect().top < innerHeight * (.82 - i * .07)));
	}
	addEventListener("scroll", () => {
		if (!pedido) {
			pedido = true;
			requestAnimationFrame(aoRolar);
		}
	}, { passive: true });
	addEventListener("resize", aoRolar);
	topo.addEventListener("focusin", () => topo.classList.remove("escondido"));
	$("#voltar-topo").addEventListener("click", () => {
		scrollTo({
			top: 0,
			behavior: menosMovimento ? "instant" : "smooth"
		});
		$(".marca").focus({ preventScroll: true });
	});
	if (matchMedia("(pointer: fine)").matches) {
		document.documentElement.classList.add("rolagem-propria");
		const trilho = document.createElement("div");
		trilho.className = "rolagem";
		trilho.setAttribute("aria-hidden", "true");
		const pegador = document.createElement("div");
		pegador.className = "rolagem-pegador";
		trilho.appendChild(pegador);
		document.body.appendChild(trilho);
		let some = 0, arrasto = null, perto = false;
		const medidas = () => {
			const total = document.documentElement.scrollHeight, vista = innerHeight;
			const alto = Math.max(36, vista * vista / total);
			return {
				total,
				vista,
				alto,
				curso: vista - alto,
				max: total - vista
			};
		};
		const desenhar = () => {
			const m = medidas();
			trilho.style.display = m.max > 4 ? "" : "none";
			pegador.style.height = `${m.alto}px`;
			pegador.style.transform = `translateY(${m.max > 0 ? scrollY / m.max * m.curso : 0}px)`;
		};
		const mostrar = () => {
			trilho.classList.add("visivel");
			clearTimeout(some);
			some = setTimeout(() => {
				if (!arrasto && !perto) trilho.classList.remove("visivel");
			}, 1100);
		};
		addEventListener("scroll", () => {
			desenhar();
			mostrar();
		}, { passive: true });
		addEventListener("resize", desenhar);
		addEventListener("mousemove", (e) => {
			const agora = e.clientX >= innerWidth - 18;
			if (agora !== perto) {
				perto = agora;
				if (perto) mostrar();
				else if (!arrasto) mostrar();
			}
		}, { passive: true });
		pegador.addEventListener("pointerdown", (e) => {
			e.preventDefault();
			pegador.setPointerCapture(e.pointerId);
			arrasto = {
				y: e.clientY,
				inicio: scrollY
			};
			trilho.classList.add("arrastando");
		});
		pegador.addEventListener("pointermove", (e) => {
			if (!arrasto) return;
			const m = medidas();
			scrollTo({
				top: arrasto.inicio + (e.clientY - arrasto.y) * (m.max / Math.max(1, m.curso)),
				behavior: "instant"
			});
		});
		const soltar = () => {
			arrasto = null;
			trilho.classList.remove("arrastando");
			mostrar();
		};
		pegador.addEventListener("pointerup", soltar);
		pegador.addEventListener("pointercancel", soltar);
		trilho.addEventListener("pointerdown", (e) => {
			if (e.target !== trilho) return;
			const m = medidas();
			scrollTo({
				top: (e.clientY - m.alto / 2) / Math.max(1, m.curso) * m.max,
				behavior: menosMovimento ? "instant" : "smooth"
			});
		});
		new ResizeObserver(desenhar).observe(document.body);
		desenhar();
	}
	if (!menosMovimento && matchMedia("(pointer: fine)").matches) {
		let alvo = scrollY, rodando = false, posto = null;
		const limite = () => document.documentElement.scrollHeight - innerHeight;
		const parar = () => {
			rodando = false;
			posto = null;
		};
		const passo = () => {
			if (!rodando) return;
			if (posto !== null && Math.abs(scrollY - posto) > 3) {
				parar();
				return;
			}
			const de = scrollY, d = alvo - de;
			if (Math.abs(d) < 1) {
				scrollTo({
					top: alvo,
					behavior: "instant"
				});
				parar();
				return;
			}
			scrollTo({
				top: de + Math.sign(d) * Math.max(1, Math.abs(d) * .16),
				behavior: "instant"
			});
			if (scrollY === de) {
				parar();
				return;
			}
			posto = scrollY;
			requestAnimationFrame(passo);
		};
		for (const ev of [
			"pointerdown",
			"click",
			"keydown"
		]) addEventListener(ev, parar, { capture: true });
		const rolaPorDentro = (el, dy) => {
			for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
				if (/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1 && (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
			}
			return false;
		};
		addEventListener("wheel", (e) => {
			if (e.ctrlKey || e.defaultPrevented || e.deltaX && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
			if (e.deltaMode === 0 && Math.abs(e.deltaY) < 40) return;
			const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
			if (rolaPorDentro(e.target, dy)) return;
			e.preventDefault();
			if (!rodando) alvo = scrollY;
			alvo = Math.max(0, Math.min(limite(), alvo + dy));
			if (!rodando) {
				rodando = true;
				requestAnimationFrame(passo);
			}
		}, { passive: false });
	}
	let salvo = null;
	try {
		salvo = localStorage.getItem("rc-idioma");
	} catch {}
	const robo = /bot|crawl|spider|slurp/i.test(navigator.userAgent);
	const inicial = salvo || (robo || (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
	if (inicial === "en") aplicarIdioma("en");
	aoRolar();
	const contarVisita = (oQue) => {
		if (location.hostname !== "radiochefe.github.io" || robo || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
		try {
			fetch("https://radio-chefe-numeros.radiochefe.workers.dev/visita", {
				method: "POST",
				mode: "no-cors",
				credentials: "omit",
				keepalive: true,
				body: oQue
			}).catch(() => {});
		} catch {}
	};
	contarVisita("visita");
	document.addEventListener("click", (e) => {
		const a = e.target.closest?.("a[href]");
		if (a?.href.startsWith("https://apps.microsoft.com/")) contarVisita("loja");
		else if (a?.href.endsWith("/RadioChefe-Setup.exe")) contarVisita("baixar");
	});
})();
