# Nallabothula Naveen Babu

### Cybersecurity Analyst | SOC Analyst L1 | Junior Penetration Tester

**Detection Engineering · Security Operations · Vulnerability Assessment · Active Directory Security**

> **Purple Team Mindset: Understand the Attack. Engineer the Detection. Strengthen the Defense.**

> **70+ CTF labs completed · 8 complete writeups · 1 WIP · 6 Wazuh incident investigation reports · SOC, VAPT & secure-coding labs**

I am a cybersecurity professional focused on Security Operations, Threat Detection, Vulnerability Assessment, and Offensive Security. My technical experience combines hands-on SIEM/EDR implementation, security event investigation, detection engineering, network security assessment, and practical penetration-testing exercises in authorized environments.

I focus on understanding security incidents beyond individual alerts — analysing underlying activity, correlating evidence, identifying potential attack techniques, and developing actionable security improvements.

My practical work includes building a Wazuh SIEM/EDR home lab, engineering custom detection rules, investigating endpoint security events, performing vulnerability assessments, developing secure Python applications with detection integration, and documenting Windows, Linux, network, and Active Directory security exercises.

**Primary Interests:** SOC Operations | Security Monitoring | Incident Response | Detection Engineering | VAPT | Threat Analysis

---

## Professional Portfolio

| Resource | Focus |
|---|---|
| [Portfolio Website](https://naveen04050722.github.io/naveen-portfolio/) | Professional profile and technical capabilities |
| [SOC Home Lab](https://github.com/Naveen04050722/enterprise-soc-home-lab) | SIEM implementation, detection engineering and incident investigations |
| [VAPT Assessment Lab](https://naveen04050722.github.io/VAPT-Assessment-Lab/) | Vulnerability assessment, validation and technical reporting |
| [Secure Python App](https://github.com/Naveen04050722/secure-python-app) | Secure authentication controls and Wazuh detection integration |
| [Cybersecurity Knowledge Base](https://naveen04050722.github.io/hacking-notes-naveen/) | Security research, practical exercises and technical writeups |
| [GitHub Profile](https://github.com/Naveen04050722) | Technical projects and documentation |

---

## 01. Core Competencies

| Security Domain | Technical Capabilities |
|---|---|
| Security Operations | SIEM monitoring, alert triage, event investigation, incident documentation |
| Detection Engineering | Custom Wazuh rules, event correlation, detection tuning, SPL queries |
| Endpoint Detection | Sysmon telemetry, endpoint event analysis, suspicious process investigation |
| Threat Detection | Authentication anomaly analysis, brute-force detection, IOC investigation |
| Incident Response | Security event validation, evidence analysis, MITRE ATT&CK mapping |
| Vulnerability Assessment | Network reconnaissance, service enumeration, vulnerability validation |
| Web Application Security | OWASP Top 10, SQL injection, XSS, IDOR, access-control testing |
| Network Security | TCP/IP, DNS, packet analysis, firewall configuration and monitoring |
| Active Directory Security | Domain enumeration, authentication security, Kerberos concepts, privilege analysis |
| Secure Coding | Input validation, scrypt hashing, TOTP 2FA, rate limiting, account lockout, parameterised SQL |
| Security Automation | Python, Bash, PowerShell |

## 02. Featured Projects & Technical Implementations

### Enterprise SOC Home Lab — SIEM / EDR & Detection Engineering

<sub>Technologies: Wazuh 4.x · Sysmon · Windows 11 · Ubuntu Server</sub>

Designed and implemented a practical Security Operations environment to centralize endpoint telemetry, monitor security events, engineer detection logic, and investigate suspicious activities.

**Architecture and implementation**

- Deployed Wazuh Manager, Indexer, and Dashboard on Ubuntu Server.
- Integrated Windows endpoint telemetry using Sysmon.
- Configured centralized security-event collection and monitoring.
- Developed custom authentication monitoring and correlation rules.
- Analysed suspicious PowerShell activity and Windows authentication events.
- Reviewed detection quality and tuned noisy alerts.
- Produced six documented incident investigation reports.

**Detection engineering highlights**

| Rule | Detection objective | Severity |
|---|---|---|
| 100100 | Windows authentication failure | Level 8 |
| 100101 | Five failed logons for the same account within 120 seconds | Level 10 |
| 92057 | Encoded PowerShell activity | Existing rule; environment-dependent |

**Example: Custom Wazuh brute-force correlation rule**

```xml
<rule id="100101" level="10" frequency="5" timeframe="120">
    <if_matched_sid>100100</if_matched_sid>
    <same_field>win.eventdata.targetUserName</same_field>
    <description>
        Brute force: 5 failed logons for the same account within 120 seconds
    </description>
    <mitre>
        <id>T1110</id>
    </mitre>
</rule>
```

**How the detection works**

The correlation rule uses `if_matched_sid` to reference authentication-failure rule 100100 and `same_field` to correlate events associated with the same target username.

When five matching authentication failures occur within the configured 120-second timeframe, the correlation rule generates a Level 10 alert.

**MITRE ATT&CK:** T1110 — Brute Force.

**Why correlation matters:** A single failed login may represent normal user activity or an incorrectly entered password. Repeated failures against the same account within a short period provide a stronger indicator that warrants investigation. Correlation helps prioritize suspicious patterns rather than treating every isolated event equally.

**Security outcome:** Implemented account-based authentication correlation to improve visibility into repeated login failures and support investigations of potential brute-force activity.

**Repository:** [Enterprise SOC Home Lab](https://github.com/Naveen04050722/enterprise-soc-home-lab)

### Vulnerability Assessment & Penetration Testing — Security Assessment Lab

<sub>Technologies: Nmap · Nessus · Burp Suite · Metasploit · Linux · Windows</sub>

Conducted structured security assessments against authorized lab environments, focusing on attack-surface identification, vulnerability investigation, validation, and technical reporting.

**Assessment activities**

- Network discovery and TCP service enumeration.
- Operating-system and service identification.
- Vulnerability scanning and manual validation.
- SMB security assessment, including MS17-010 exposure.
- FTP access-control and anonymous-write testing.
- Web application vulnerability assessment.
- Authentication and access-control testing.
- Evidence collection and remediation-oriented reporting.

**Selected assessment results**

- Documented MS17-010 exposure on the lab's Client02 system.
- Investigated anonymous FTP write access and potential interaction with the IIS web root.
- Validated relevant HTTP responses and documented observed behaviour.
- Recorded assessment evidence and retest observations.

**Deliverable:** A structured VAPT report containing technical findings, supporting evidence, validation status, and assessment limitations.

**Assessment report:** [VAPT Assessment Lab](https://naveen04050722.github.io/VAPT-Assessment-Lab/)

### Active Directory Security Assessment Lab

<sub>Technologies: Windows Server · Active Directory · PowerShell · Kerbrute · Incognito</sub>

Practised enterprise identity-security assessment techniques in a controlled Windows domain environment, focusing on authentication mechanisms, account security, and privilege-related risks.

**Technical exercises**

- Active Directory domain and account enumeration.
- Windows authentication and access-control analysis.
- Kerberos security concepts and authentication assessment.
- Password-spraying assessment using Kerbrute.
- Token impersonation concepts using Incognito.
- PowerShell Remoting and remote administration.
- Investigation of privilege and credential exposure risks.

**Security focus:** Understanding how weaknesses in identity management and authentication can contribute to unauthorized access and lateral movement.

### Secure Python Application — Secure Coding & Detection

<sub>Technologies: Python · scrypt · TOTP · SQLite · Wazuh</sub>

Developed a Python application to practise secure authentication and defensive application controls, then integrated its security events with Wazuh for detection testing.

**Application security controls**

- Input validation with strict allow-list rules.
- scrypt password hashing with a random 16-byte salt per user.
- TOTP-based two-factor authentication (RFC 6238).
- Rate limiting (20 login attempts / 60 seconds per source).
- Account lockout (5 failed attempts → 5 minutes).
- Generic authentication responses to prevent username enumeration.
- Parameterised SQLite queries.
- Structured security event logging for SIEM ingestion.

**Detection integration**

- Authored Wazuh rules **100110–100113** for authentication activity, lockout events and repeated failed-authentication events.
- Rule 100113 uses a five-event threshold within 120 seconds, mapped to **MITRE ATT&CK T1110**.
- Rule behaviour tested with Wazuh Logtest; live alert evidence confirmed for rule 100110.
- The repeated-event rule counts matching failed-authentication events — not same-account correlation.

**Repository:** [Secure Python Application](https://github.com/Naveen04050722/secure-python-app)

### Cybersecurity Technical Knowledge Base

Maintained a structured technical knowledge base containing practical security exercises, CTF documentation, and repeatable technical walkthroughs.

**Selected documented machines:** Atom, Breeze, Grunt, Kwibi, Prison, Shinchan, Snuggle and Tussle. Shiro is a work in progress.

**Documentation includes**

- Linux and Windows enumeration.
- Privilege-escalation techniques.
- Active Directory security assessments.
- Network reconnaissance and service discovery.
- Web application security testing.
- Vulnerability investigation and validation.
- Practical CTF machine writeups.

**Knowledge base:** [Hacking Notes](https://naveen04050722.github.io/hacking-notes-naveen/)

---

## 03. Detection Engineering & Security Analytics

I focus on developing practical detection logic and understanding how security events can be identified through centralized logging and correlation.

### Wazuh — Windows Authentication Monitoring

Implemented custom detection logic to identify authentication failures and correlate repeated failures against the same account.

**Detection objectives**

- Identify repeated failed authentication attempts.
- Correlate events within a defined time window.
- Increase alert severity when correlation conditions are met.
- Map relevant activity to MITRE ATT&CK T1110.

### Wazuh — Application Security Events

Integrated Secure Python Application authentication events with Wazuh and authored rules **100110–100113** for authentication activity, lockout events and repeated failed-authentication events.

- Rule 100113 — five matching failed-authentication events within 120 seconds, mapped to **MITRE ATT&CK T1110**.
- Rule behaviour tested with Wazuh Logtest; live alert evidence confirmed for rule 100110.
- The repeated-event rule counts matching failed-authentication events; it should not be interpreted as same-account correlation.

### Splunk — Password-Spraying Detection

Example SPL query to identify source IP addresses associated with failed authentication attempts against multiple distinct accounts:

```spl
index=winevents EventCode=4625
| stats dc(Account_Name) as accounts by src_ip
| where accounts >= 3
```

This analytical approach can help identify source IP addresses associated with failed logons against three or more distinct accounts.

**Note:** Field names, index names, and detection thresholds must be validated against the actual event source and field extractions.

---

## 04. Security Tools & Technologies

| Technology | Applied Use |
|---|---|
| Wazuh 4.x | SIEM/EDR deployment, custom detection rules, FIM, SCA, alert investigation |
| Splunk Enterprise | Security log analysis, SPL, dashboards and alerting |
| Sysmon | Windows endpoint telemetry and process-event investigation |
| SentinelOne | Endpoint security and alert-analysis concepts |
| Snort | Network intrusion detection and signature concepts |
| Wireshark | Packet capture and network protocol analysis |
| Nmap | Network discovery, service enumeration and vulnerability checks |
| Nessus | Vulnerability scanning and assessment |
| Burp Suite | Web application security testing |
| Metasploit | Authorized lab-based vulnerability validation |
| Kerbrute | Active Directory authentication security assessment |
| Incognito | Windows token impersonation assessment |
| PowerShell | Windows security investigation and administration |
| Python / Bash | Security scripting and automation |

## 05. Security Evidence & Project Validation

My technical work is supported by practical lab implementations, detection configurations, investigation reports, and documented assessment evidence.

**SOC and Detection Engineering**

- Custom Wazuh authentication rules: 100100 and 100101.
- Encoded PowerShell detection investigation.
- Six documented incident investigation reports.
- Windows endpoint telemetry collection and analysis.

**Vulnerability Assessment**

- Documented MS17-010 assessment on Client02.
- Anonymous FTP write-access investigation.
- Service enumeration and vulnerability validation.
- Supporting screenshots and assessment documentation.

**Active Directory**

- Token impersonation assessment.
- PowerShell Remoting exercises.
- Kerbrute-based authentication testing.

**Secure Coding & AppSec**

- Python secure application with scrypt, TOTP 2FA, rate limiting, lockout and parameterised SQLite.
- Wazuh rules 100110–100113 for application security events.
- Logtest validation and live alert evidence for rule 100110.

Project-specific evidence is available through the linked repositories and assessment reports.

## 06. Professional Development Roadmap

Continuously developing my capabilities in modern enterprise security technologies and advanced detection engineering.

**Current learning priorities**

- Microsoft Sentinel and Kusto Query Language (KQL).
- Microsoft Defender XDR and endpoint investigation.
- SOAR workflows and incident-response automation.
- BloodHound and Active Directory attack-path analysis.
- AWS and Azure cloud security.
- Identity and Access Management (IAM).
- Threat hunting and advanced detection engineering.

## 07. Practical Learning & Experience

- Completed 70+ CTF lab exercises and practical security challenges.
- Maintained eight complete technical writeups (Shiro is a work in progress).
- Built and maintained a Wazuh SIEM/EDR home lab.
- Developed custom security detection and correlation rules.
- Produced six incident investigation reports.
- Developed a secure Python application with Wazuh detection integration.
- Practised network, web application, Windows, Linux, and Active Directory security assessments.
- Continuously develop technical knowledge through hands-on cybersecurity environments.

## 08. Responsible Security Research

All security assessments and demonstrations are performed within authorized lab environments, CTF platforms, or self-owned infrastructure.

My approach emphasizes responsible testing, technical accuracy, and transparent reporting.

- Assessment scope and authorization are respected.
- Confirmed vulnerabilities are distinguished from unverified scanner observations.
- Findings are supported by available technical evidence.
- Destructive testing is avoided unless explicitly authorized.
- Sensitive credentials and confidential information are excluded from public documentation.
- Limitations and validation status are documented wherever applicable.

## 09. Career Opportunities

I am actively pursuing opportunities where I can contribute to security monitoring, threat detection, incident investigation, vulnerability assessment, and enterprise security operations.

**Target roles**

- SOC Analyst — L1
- Security Operations Analyst
- Information Security Analyst
- Junior Cybersecurity Analyst
- Vulnerability Assessment Analyst
- Junior Penetration Tester

I am particularly interested in working with security teams that value analytical thinking, technical investigation, continuous learning, and measurable security improvements.

## 10. Connect & Collaborate

| Platform | Link |
|---|---|
| Portfolio | [Visit Portfolio](https://naveen04050722.github.io/naveen-portfolio/) |
| GitHub | [View GitHub](https://github.com/Naveen04050722) |
| SOC Home Lab | [View Project](https://github.com/Naveen04050722/enterprise-soc-home-lab) |
| VAPT Assessment | [View Assessment](https://naveen04050722.github.io/VAPT-Assessment-Lab/) |
| Secure Python App | [View Project](https://github.com/Naveen04050722/secure-python-app) |
| Technical Notes | [Explore Writeups](https://naveen04050722.github.io/hacking-notes-naveen/) |

---

*Investigate with precision. Detect with purpose. Test responsibly. Improve continuously.*
