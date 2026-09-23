---
title: "The Arms Race You're Not Watching"
subtitle: 'Adversarial AI, Frontier Models, and the End of "Good Enough" Defence'
date: 2026-05-08T05:12:15Z
description: "Two of the biggest AI labs in the world have now officially entered the cybersecurity space with dedicated frontier models — and while neither is available to the general public, their existence alone is reshaping how the industry thinks about vulnerability discovery."
notice: |
  **Disclaimer: all information presented is publicly available (see resources below) and this article contains no proprietary information from any company or organization.**
substack: https://dltxt.substack.com/p/the-arms-race-youre-not-watching
---

There's a quiet arms race happening right now, and instead of building missiles or launching satellites. This race is more discreet, and more complex than ever. No longer are nation states the sole actor in the race’s outcome but held at the helm of private companies and organizations.

## The New Frontier Models: Claude Mythos and GPT-5.5-Cyber

Two of the biggest AI labs in the world have now officially entered the cybersecurity space with dedicated frontier models — and while neither is available to the general public, their existence alone is reshaping how the industry thinks about vulnerability discovery.

Anthropic’s **Claude Mythos** (currently in restricted preview) is the one getting more clout out of the two, partly because of extensive market and partly because of its capabilities. Early results from the preview have been striking. The model has reportedly identified multiple zero-day vulnerabilities across major platforms, including bugs that had been sitting undetected for decades such as the long-standing flaw in OpenBSD. Kind of ironic that these bugs both human analysts and hackers walked past for decades were all scooped up by a model in one run.

[An initiative to secure the world's software | Project Glasswing](https://www.youtube.com/watch?v=INGOC6-LLv0)

In Response, project Glasswing was announced on April 7, 2026. It is an Anthropic-led coalition that includes Amazon Web Services, Apple, Broadcom, Cisco, CrowdStrike, Google, JPMorganChase, the Linux Foundation, Microsoft, Nvidia, and Palo Alto Networks in which these companies are given restricted preview to Claude Mythos to scan critical software, open-source projects, and infrastructure for vulnerabilities *before* attackers can exploit them. OpenAI, for its part, has announced **GPT-5.5-Cyber** under similarly restricted access. It hasn’t attracted the same level of attention, since it has been much quieter about its capabilities and performance.

However, it is not uncommon for tech CEOs to oversell AI capabilities before. Jensen Huang recently suggested engineers should be spending at least $250,000 on tokens 🤨, a claim that raised more than a few eyebrows and rightfully so since more tokens means more demand for Nvidia GPUs. And most notably, the companies in Project Glasswing haven’t yet rolled out any major public patches tied to Mythos findings. Whether that’s because the project is still early, or because the results are being quietly actioned behind the scenes, is genuinely unclear. Since neither model is available for independent benchmarking, we can only take the labs at their word for now.

It is equally important to note that the release of these two models might serve as a catalyst, kickstarting a series of Specialized models for legal research, medical diagnosis, and financial analysis. The structural shift these models represent in specialized LLMs purpose-built for security is very much real. Regardless of the actual capabilities of the two frontier LLM models right, the industry will develop standing on the shoulders of these two giants, and hopefully we will be seeing much complex and advanced models with enhanced performance over the next 24-48 months that may turn much of the marketing promises into reality.

## How AI is changing the attack surface

The same capabilities that make Claude Mythos useful for defence make adversarial versions of these models genuinely dangerous. And these are not hypothetical scenarios, they are already occurring in the industry.

### Death of the 30-day patching window

The traditional vulnerability management cycle assumed you had about 30 days after a CVE dropped to get a patch out. Even that timeline has been criticized since the early 2000s, when the industry started pushing toward risk-based prioritization. But it was at least workable.

That window is gone. Before AI, attackers were typically weaponizing known vulnerabilities within 24–48 hours of public disclosure. With adversarial AI in the loop, that timeline compresses to minutes. The model doesn’t need to sleep, doesn’t need to read the CVE writeup carefully, and doesn’t need a senior researcher to sanity-check its exploit code.

### Closing of the logic gap between human and AI reasoning capabilities

Automated scanners like Nessus and Qualys are excellent at finding missing patches and misconfigurations. However, the scanners are much weaker against logic flaws which are vulnerabilities that exist not because of a missing update, but because of how a system was designed.

LLMs work differently. They are trained and reasoned on millions of CVEs, exploit repositories, and codebases. As a result they’re capable of semantic analysis beyond mere pattern matching that automated scanners do. An AI agent can ingest a set of API endpoints and reason that while Endpoint A shouldn’t logically allow access to Endpoint B, a specific sequence of malformed requests could confuse the state machine and get you there anyway.

### Adaptive payload generation

Security teams have long relied on WAF (Web Application Firewall) signatures to block known attack patterns. The problem is that adversarial AI can use generative techniques to test thousands of slightly varied payloads against a target’s defences in milliseconds to learn in real time which character encodings, timing delays, or request sequences bypass your specific WAF configuration. There is no effective defence against it yet. Since the attacker doesn’t need to get it right on the first try. They just need to get it right *once*, across thousands of automated attempts. That’s a fundamentally different threat model than the one most WAF deployments were designed for.

### Vulnerability chaining at scale

Individual low-severity vulnerabilities often get deprioritized. A CVSS score of 3.0 isn’t necessary something worth to set off alarm bells for. But once adversarial stack enough low-severity issues in the right sequence and it can construct a high-impact exploit chain. This has always been true; what’s changed is who can do it.

![Screenshot of Check Point's advisory “Preventative Hotfix for CVE-2024-24919 – Quantum Gateway Information Disclosure”, flagged Security Alert: High](checkpoint-cve-2024-24919.webp "One example of Vulnerability chaining was the Check Point Information Disclosure where a low and a medium resulted in a high")

Vulnerability chaining used to be the domain of elite security researchers with deep knowledge of a specific target environment. Adversarial AI turns it into an automated assembly line. Now, a moderately resourced attacker, or even a script kiddie with the right hardware setup can now run exploit chains that would have previously required a team of specialists. This significant downgrading of ease into advanced offensive capability is not a good thing for security teams and governments.

## The Geopolitics Layer 🌏

None of this is happens in a vacuum, of-course. State actors have been running automated offensive cyber operations for years before AI was a thing, and they are quickly adapting to AI-agumented tooling

During the 2025 Asian Winter Games, the NSA’s Office of Tailored Access Operations (TAO) was (allegedly) linked to infrastructure attacks targeting the event’s systems. Operations like this, which previously required careful manual coordination, are increasingly being handed off to agentic AI workflows in automated pipelines that can discover, develop, and deploy exploits within hours of identifying a vulnerability, all without meaningful human intervention at each step.

The geopolitical implications of this are significant and underappreciated. When offensive cyber capability can be automated and scaled, the barrier to conducting a serious infrastructure attack drops dramatically. And the attribution problem only gets worse because state actors can more easily impersonate one another’s tooling and techniques. They also have access to more computational powers than most private corporations, with the industrialization of adversarial AI through automated pipelines, state-level cyber programs will only continue to player a bigger role in the current geopolitical dynamics. AI is already a core feature across multiple major powers. Furthermore, cheaper, more token-efficient models are going to make this even more accessible over time. We’ll come back to that in a future issue.

## What Policymakers should be doing

The policy response to AI-augmented cyber threats has been slow, and in some cases, still anchored to frameworks that predate this threat environment entirely. A few things that needs to be changed right off the bat includes:

1. **Retire CVSS scores as the primary risk filter.** The Common Vulnerability Scoring System was never designed to account for the chaining of low-severity vulnerabilities into high-impact exploit chains. Using it as the primary triage mechanism means systematically underweighting a category of risk that adversarial AI is specifically good at exploiting. A risk-based framework that evaluates public-facing low-severity vulnerabilities in the context of what they could be chained with is no longer a nice-to-have.

2. **Mandate real-time threat intelligence sharing.** The speed at which AI can operationalize a newly disclosed vulnerability means that the gap between discovery and exploitation is now too short for organizations to act independently. The only realistic way to close this gap at scale is through government backed threat intelligence sharing initiative. Currently, there lacks a near-real-time pipeline nor the necessary infrastructure to make that a reality and governments across the globe need to step up their game

3. **Invest in autonomous defense capabilities, not just detection.** The current model which consists of detect, alert, human remediation doesn’t work when the attack timeline can be compressed to minutes using adversarial AI. Organizations and governments need to be building and funding autonomous defense agents capable of responding at the same speed as the attacks they’re facing. Project. Glasswing, where AI is explicitly deployed for proactive defense rather than just offense, points in the right direction. Public sector equivalents need to exist to set an official guideline.

4. **Establish international norms around AI-augmented cyber operations.** This is the long game, and it’s genuinely hard. But the alternative is a world where every state actor is running fully automated offensive cyber programs with no agreed-upon limits is much worse. The Budapest Convention on Cybercrime was a start; an equivalent framework that addresses AI-augmented attacks, autonomous exploit deployment, and AI-assisted infrastructure targeting needs to be on the negotiating table.

   ![Etta Hulme cartoon: a man holding an umbrella labelled “SALT TALKS” and a salt canister labelled “Arms Control — when it rains it pours” walks through a downpour of bullets falling from clouds labelled “ARMS PROLIFERATION”](etta-hulme-salt-talks-1974.webp "When it rans it pours by Etta Hulme in 1974")

   As for enforcing the terms, one can draw parallel from the SALT I and SALT II agreements between the US and USSR during the cold war. However, given that state actors are already pretending to be one another in cyber operations, the verification problem is real, but having some dialogue between countries is better than none.

5. **Treat AI cyber models as dual-use technology.** Export control frameworks already exist for conventional weapons and some categories of software. AI models purpose-built for vulnerability discovery and exploitation should be in scope for similar frameworks, not to stifle defensive research, but to slow the proliferation of offensive capability to adversarial state actors and non-state groups.

## So… is it joever then? 🙈

I may have come off as too much of a doomer so far in the article. But quite the opposite, I am very optimistic about the future, but we are facing a lot of uncertainties in terms of how we are getting there.

The same capabilities that make AI dangerous as an offensive tool make it powerful as a defensive one. If an AI system can autonomously find and exploit vulnerabilities, it can, in principle, also find and fix them. The question is whether the defense side of that equation gets resourced and developed at the same pace as the offense side. Projects like Glasswing suggest there’s serious institutional will to push in that direction.

The competitive pressure from specialized LLMs is also a forcing function for the defensive ecosystem. If the next 12–18 months produce significantly more capable security-focused models on both sides, the organizations and governments that have already invested in autonomous defense infrastructure will be in a much better position than those still running the 30-day patch cycle.

The window to get ahead of this is narrowing. But it’s not closed yet.

Next issue: How cheaper, token-efficient models are lowering the barrier to adversarial AI — and what that means for organizations without enterprise security budgets.

## Sources

- <https://www.forrester.com/blogs/project-glasswing-shows-that-ai-will-break-the-vulnerability-management-playbook/>
- <https://www.forrester.com/blogs/project-glasswing-the-10-consequences-nobodys-writing-about-yet/>
- [Why Anthropic’s Mythos Is Sparking Alarm](https://www.youtube.com/watch?v=JmFKaqJg5X4)
- <https://www.anthropic.com/glasswing>
- <https://maccarita.com/posts/idesaster/>
- <https://www.aisi.gov.uk/blog/our-evaluation-of-openais-gpt-5-5-cyber-capabilities>

## Agentic workflow used:

- Research agent - GPT for news, security blogs and communities
- Writer - myself
- Critic agent - Claude Opus 4.7 for challenging claims written
- Verifier agent - Gemini for validating sources and accuracy of claims
- Editor agent - Deepseek V4 pro - polishing tone and clarity
