// UI text in English and Tamil. Job data (titles, descriptions) stays as entered.
// Use {name} placeholders for values.

export const DICT = {
  en: {
    'nav.home': 'Home', 'nav.jobs': 'Browse Jobs', 'nav.fresher': 'Fresher Zone', 'nav.insights': 'Salary Insights',
    'nav.saved': 'Saved', 'nav.dashboard': 'Dashboard', 'nav.applications': 'My Applications', 'nav.applicants': 'Applicants',
    'nav.profile': 'Profile', 'nav.postJob': 'Post a Job', 'nav.login': 'Log in', 'nav.register': 'Sign up', 'nav.logout': 'Log out',
    'nav.theme': 'Toggle dark mode', 'nav.lang': 'தமிழ்',

    'common.loading': 'Loading…', 'common.retry': 'Retry', 'common.save': 'Save', 'common.saving': 'Saving…', 'common.cancel': 'Cancel',
    'common.delete': 'Delete', 'common.edit': 'Edit', 'common.view': 'View', 'common.search': 'Search', 'common.clear': 'Clear filters',
    'common.close': 'Close',

    'demo.banner': 'Demo mode: everything is stored in this browser only (no backend). Demo logins: employer@jobsphere.dev / seeker@jobsphere.dev, password: password123',
    'footer.text': 'JobSphere · Built with React, Spring Boot & MongoDB',
    'notfound.text': 'This page does not exist.', 'notfound.home': 'Go home',

    'home.title': 'Find your next opportunity',
    'home.subtitle': 'Search in plain words, see how well your resume matches each job, and track every application in one place.',
    'home.placeholder': 'Try: "react jobs in chennai 2 years" or "fresher java internship"',
    'home.popular': 'Popular:', 'home.openJobs': 'Open jobs', 'home.companies': 'Companies', 'home.cities': 'Cities',
    'home.latest': 'Latest jobs', 'home.viewAll': 'View all', 'home.recent': 'Recently viewed', 'home.noJobs': 'No jobs yet.',
    'home.f1.title': 'Resume match score', 'home.f1.text': 'Upload your resume and see a match % with missing skills for every job.',
    'home.f2.title': 'Track applications', 'home.f2.text': 'Applied → Shortlisted → Interview → Selected, with email updates.',
    'home.f3.title': 'Interview prep', 'home.f3.text': 'Every job shows likely interview questions for its tech stack.',
    'home.fresherTitle': 'Just graduated?', 'home.fresherText': 'Internships and 0–1 year jobs, plus tips to land your first offer.',
    'home.fresherCta': 'Open Fresher Zone',

    'feed.title': 'Browse jobs', 'feed.subtitle': 'Type naturally - we understand city, experience, salary and job type.',
    'feed.placeholder': 'e.g. "python jobs in bangalore above 6 lpa"', 'feed.understood': 'Understood:',
    'feed.found': '{n} jobs found', 'feed.allLocations': 'All locations', 'feed.allTypes': 'All job types', 'feed.anyExp': 'Any experience',
    'feed.exp01': '0–1 yrs', 'feed.exp24': '2–4 yrs', 'feed.exp5': '5+ yrs', 'feed.anySalary': 'Any salary', 'feed.salaryMin': '{n}+ LPA',
    'feed.fresherOnly': 'Fresher friendly', 'feed.sortBy': 'Sort',
    'feed.sort.newest': 'Newest', 'feed.sort.salary': 'Highest salary', 'feed.sort.expLow': 'Experience: low to high',
    'feed.sort.expHigh': 'Experience: high to low', 'feed.sort.popular': 'Most viewed', 'feed.sort.match': 'Best match for me',
    'feed.list': 'List', 'feed.map': 'Map', 'feed.noMatch': 'No jobs match your search.', 'feed.mapNote': '{n} jobs could not be placed on the map (remote or unknown city).',
    'chip.location': 'City', 'chip.type': 'Type', 'chip.exp': 'Experience', 'chip.salary': 'Salary', 'chip.fresher': 'Fresher', 'chip.keywords': 'Keywords',
    'chip.upTo': 'up to {n} yrs', 'chip.from': '{n}+ yrs', 'chip.range': '{a}–{b} yrs', 'chip.salaryMin': '≥ {n} LPA',

    'job.views': '{n} views', 'job.fresher': 'Fresher friendly', 'job.description': 'Job description', 'job.skills': 'Skills required',
    'job.profile': 'Profile', 'job.location': 'Location', 'job.type': 'Job type', 'job.experience': 'Experience', 'job.salary': 'Salary',
    'job.notDisclosed': 'Not disclosed', 'job.save': 'Save', 'job.saved': 'Saved', 'job.share': 'Share', 'job.copy': 'Copy link',
    'job.copied': 'Link copied!', 'job.apply': 'Apply now', 'job.applied': 'Applied ✓', 'job.loginToApply': 'Log in to apply',
    'job.match': '{n}% match', 'job.matchTitle': 'Your match score', 'job.matchHint': 'You have {matched} of {total} required skills.',
    'job.youHave': 'You have', 'job.missing': 'Skill gap - learn these', 'job.learn': 'Learn',
    'job.gapGreat': 'Great! You have every skill this job asks for.',
    'job.addSkills': 'Add your skills or upload a resume to see how well you match this job.', 'job.goProfile': 'Go to profile',
    'job.loginForMatch': 'Log in as a job seeker to see your match score and skill gap.',
    'job.interview': 'Interview prep', 'job.interviewHint': 'Questions commonly asked for this tech stack. Practise answering them out loud.',
    'job.back': 'Back to jobs', 'job.deleteConfirm': 'Delete this job permanently? Its applications will also be removed.',
    'job.yourJob': 'You posted this job', 'job.applicants': 'View applicants',

    'exp.fresher': 'Fresher', 'exp.years': '{n} yrs exp',
    'ago.justNow': 'just now', 'ago.hours': '{n}h ago', 'ago.days': '{n}d ago', 'ago.months': '{n} mo ago',

    'apply.title': 'Apply for {title}', 'apply.cover': 'Short note to the employer (optional)',
    'apply.coverPh': 'Why are you a good fit? Mention a project or skill.', 'apply.resume': 'Resume',
    'apply.noResume': 'No resume uploaded yet. You can still apply, but employers prefer a resume.',
    'apply.uploadResume': 'Upload resume (PDF)', 'apply.submit': 'Submit application', 'apply.submitting': 'Submitting…',
    'apply.success': 'Application sent! Track it in My Applications.',

    'auth.loginTitle': 'Welcome back', 'auth.loginSub': 'Log in to apply, save jobs and track applications.',
    'auth.registerTitle': 'Create your account', 'auth.registerSub': 'Free for job seekers and employers.',
    'auth.email': 'Email', 'auth.password': 'Password', 'auth.name': 'Full name', 'auth.company': 'Company name',
    'auth.iam': 'I am a', 'auth.seeker': 'Job seeker', 'auth.employer': 'Employer',
    'auth.noAccount': "Don't have an account?", 'auth.haveAccount': 'Already have an account?',
    'auth.demo': 'Try a demo account:', 'auth.demoEmployer': 'Demo employer', 'auth.demoSeeker': 'Demo job seeker',
    'auth.submitLogin': 'Log in', 'auth.submitRegister': 'Create account', 'auth.needRole': 'This page is for {role}s.',
    'auth.pleaseLogin': 'Please log in to continue.',

    'profile.title': 'My profile', 'profile.sub': 'Your skills power the match score on every job.',
    'profile.resume': 'Resume', 'profile.upload': 'Upload PDF', 'profile.replace': 'Replace PDF', 'profile.current': 'Current resume:',
    'profile.none': 'No resume uploaded yet.', 'profile.reading': 'Reading your resume…',
    'profile.extracted': 'Found {n} skills in your resume - added below. Review and save.',
    'profile.skills': 'My skills', 'profile.skillsHint': 'Type a skill and press Enter. Click a skill to remove it.',
    'profile.skillPh': 'e.g. react, docker, sql', 'profile.saved': 'Profile saved ✓', 'profile.suggest': 'Suggestions from popular jobs:',
    'profile.name': 'Name', 'profile.company': 'Company', 'profile.pdfOnly': 'Please choose a PDF file under 2 MB.',

    'apps.title': 'My applications', 'apps.sub': 'Track the status of every job you applied to.',
    'apps.empty': "You haven't applied to any job yet.", 'apps.browse': 'Browse jobs', 'apps.withdraw': 'Withdraw',
    'apps.withdrawConfirm': 'Withdraw this application?', 'apps.appliedOn': 'Applied {date}', 'apps.rejectedNote': 'Not selected this time - keep going!',

    'status.APPLIED': 'Applied', 'status.SHORTLISTED': 'Shortlisted', 'status.INTERVIEW': 'Interview', 'status.SELECTED': 'Selected', 'status.REJECTED': 'Rejected',

    'emp.title': 'Employer dashboard', 'emp.sub': 'Performance of the jobs you posted.', 'emp.jobs': 'Jobs posted', 'emp.views': 'Total views',
    'emp.applications': 'Applications', 'emp.conversion': 'Apply rate', 'emp.perJob': 'Most viewed jobs',
    'emp.pipeline': 'Hiring pipeline', 'emp.myJobs': 'My jobs', 'emp.newJob': 'New job', 'emp.manage': 'Manage applicants',
    'emp.noJobs': "You haven't posted any jobs yet.", 'emp.col.title': 'Title', 'emp.col.views': 'Views', 'emp.col.apps': 'Applicants',
    'emp.col.posted': 'Posted', 'emp.col.actions': 'Actions',

    'kanban.title': 'Applicants', 'kanban.sub': 'Drag a card to another column to change its status. The candidate gets an email.',
    'kanban.allJobs': 'All jobs', 'kanban.empty': 'No applicants yet.', 'kanban.resume': 'Resume', 'kanban.noResume': 'No resume',
    'kanban.drop': 'Drop here', 'kanban.moveTo': 'Move to',

    'insights.title': 'Salary insights', 'insights.sub': 'Based on current job posts on JobSphere (lakhs per annum).',
    'insights.byCity': 'Average salary by city', 'insights.byRole': 'Highest paying roles', 'insights.topSkills': 'Most in-demand skills',
    'insights.byExp': 'Average salary by experience', 'insights.jobs': '{n} jobs', 'insights.lpa': '{n} LPA',
    'insights.note': 'Average of the middle of each salary range. Jobs without a salary are skipped.',

    'fresher.title': 'Fresher Zone', 'fresher.sub': 'Internships and jobs that need 0–1 year of experience.',
    'fresher.tipsTitle': 'Tips to land your first job',
    'fresher.tip1': 'Build 2–3 real projects and put them on GitHub with a clear README.',
    'fresher.tip2': 'Keep your resume to one page and list skills that match the job.',
    'fresher.tip3': 'Use the match score on each job to find skills worth learning next.',
    'fresher.tip4': 'Practise the interview questions shown on every job page.',
    'fresher.tip5': 'Apply early - most jobs get the most attention in the first week.',
    'fresher.jobs': 'Fresher-friendly jobs',

    'saved.title': 'Saved jobs', 'saved.sub': 'Jobs you bookmarked (stored in this browser).', 'saved.empty': 'No saved jobs yet. Tap the heart on any job.',

    'create.title': 'Post a new job', 'create.sub': 'Fill in the details below to publish a job opening.', 'create.submit': 'Publish job',
    'edit.title': 'Edit job', 'edit.sub': 'Update the job details and save.', 'edit.submit': 'Save changes',
    'form.title': 'Job title', 'form.company': 'Company', 'form.profile': 'Profile / role', 'form.location': 'Location', 'form.type': 'Job type',
    'form.exp': 'Experience (years)', 'form.salary': 'Salary', 'form.techs': 'Technologies', 'form.techsHint': 'Comma separated, e.g. java, spring boot, react',
    'form.desc': 'Description', 'form.descPh': 'Describe the role, responsibilities and requirements…',
    'form.err.title': 'Job title is required.', 'form.err.company': 'Company name is required.', 'form.err.exp': 'Experience must be 0 or more.',
  },

  ta: {
    'nav.home': 'முகப்பு', 'nav.jobs': 'வேலைகள்', 'nav.fresher': 'புதியவர்கள்', 'nav.insights': 'சம்பள விவரம்',
    'nav.saved': 'சேமித்தவை', 'nav.dashboard': 'டாஷ்போர்டு', 'nav.applications': 'என் விண்ணப்பங்கள்', 'nav.applicants': 'விண்ணப்பதாரர்கள்',
    'nav.profile': 'சுயவிவரம்', 'nav.postJob': 'வேலை பதிவிடு', 'nav.login': 'உள்நுழை', 'nav.register': 'பதிவு செய்', 'nav.logout': 'வெளியேறு',
    'nav.theme': 'இருண்ட பயன்முறை', 'nav.lang': 'English',

    'common.loading': 'ஏற்றுகிறது…', 'common.retry': 'மீண்டும் முயல்', 'common.save': 'சேமி', 'common.saving': 'சேமிக்கிறது…', 'common.cancel': 'ரத்து',
    'common.delete': 'நீக்கு', 'common.edit': 'திருத்து', 'common.view': 'பார்', 'common.search': 'தேடு', 'common.clear': 'வடிகட்டிகளை அழி',
    'common.close': 'மூடு',

    'demo.banner': 'டெமோ பயன்முறை: எல்லா தரவும் இந்த உலாவியில் மட்டும். டெமோ கணக்குகள்: employer@jobsphere.dev / seeker@jobsphere.dev, கடவுச்சொல்: password123',
    'footer.text': 'JobSphere · React, Spring Boot & MongoDB கொண்டு உருவாக்கப்பட்டது',
    'notfound.text': 'இந்தப் பக்கம் இல்லை.', 'notfound.home': 'முகப்புக்குச் செல்',

    'home.title': 'உங்கள் அடுத்த வாய்ப்பைக் கண்டறியுங்கள்',
    'home.subtitle': 'சாதாரண வார்த்தைகளில் தேடுங்கள், ஒவ்வொரு வேலைக்கும் உங்கள் ரெஸ்யூம் எவ்வளவு பொருந்துகிறது என்று பாருங்கள், எல்லா விண்ணப்பங்களையும் ஒரே இடத்தில் கண்காணியுங்கள்.',
    'home.placeholder': 'உதா: "react jobs in chennai 2 years" அல்லது "fresher java internship"',
    'home.popular': 'பிரபலம்:', 'home.openJobs': 'திறந்த வேலைகள்', 'home.companies': 'நிறுவனங்கள்', 'home.cities': 'நகரங்கள்',
    'home.latest': 'சமீபத்திய வேலைகள்', 'home.viewAll': 'அனைத்தும் பார்', 'home.recent': 'சமீபத்தில் பார்த்தவை', 'home.noJobs': 'இன்னும் வேலைகள் இல்லை.',
    'home.f1.title': 'ரெஸ்யூம் பொருத்த மதிப்பெண்', 'home.f1.text': 'ரெஸ்யூமை பதிவேற்றி, ஒவ்வொரு வேலைக்கும் பொருத்த % மற்றும் இல்லாத திறன்களைப் பாருங்கள்.',
    'home.f2.title': 'விண்ணப்ப கண்காணிப்பு', 'home.f2.text': 'விண்ணப்பித்தது → தேர்வுப்பட்டியல் → நேர்காணல் → தேர்வு, மின்னஞ்சல் அறிவிப்புடன்.',
    'home.f3.title': 'நேர்காணல் தயாரிப்பு', 'home.f3.text': 'ஒவ்வொரு வேலையிலும் அதன் தொழில்நுட்பங்களுக்கான நேர்காணல் கேள்விகள்.',
    'home.fresherTitle': 'இப்போதுதான் படிப்பை முடித்தீர்களா?', 'home.fresherText': 'இன்டர்ன்ஷிப் மற்றும் 0–1 வருட அனுபவ வேலைகள், முதல் வேலை பெற உதவிக் குறிப்புகள்.',
    'home.fresherCta': 'புதியவர்கள் பகுதி',

    'feed.title': 'வேலைகளைத் தேடு', 'feed.subtitle': 'இயல்பாக டைப் செய்யுங்கள் - நகரம், அனுபவம், சம்பளம், வேலை வகை எல்லாம் புரிந்துகொள்வோம்.',
    'feed.placeholder': 'உதா: "python jobs in bangalore above 6 lpa"', 'feed.understood': 'புரிந்தது:',
    'feed.found': '{n} வேலைகள் கிடைத்தன', 'feed.allLocations': 'எல்லா இடங்களும்', 'feed.allTypes': 'எல்லா வகைகளும்', 'feed.anyExp': 'எந்த அனுபவமும்',
    'feed.exp01': '0–1 வருடம்', 'feed.exp24': '2–4 வருடம்', 'feed.exp5': '5+ வருடம்', 'feed.anySalary': 'எந்த சம்பளமும்', 'feed.salaryMin': '{n}+ LPA',
    'feed.fresherOnly': 'புதியவர்களுக்கு ஏற்றது', 'feed.sortBy': 'வரிசை',
    'feed.sort.newest': 'புதியவை', 'feed.sort.salary': 'அதிக சம்பளம்', 'feed.sort.expLow': 'அனுபவம்: குறைவு முதல்',
    'feed.sort.expHigh': 'அனுபவம்: அதிகம் முதல்', 'feed.sort.popular': 'அதிகம் பார்க்கப்பட்டவை', 'feed.sort.match': 'எனக்கு சிறந்த பொருத்தம்',
    'feed.list': 'பட்டியல்', 'feed.map': 'வரைபடம்', 'feed.noMatch': 'உங்கள் தேடலுக்கு வேலைகள் இல்லை.', 'feed.mapNote': '{n} வேலைகளை வரைபடத்தில் காட்ட முடியவில்லை (ரிமோட் அல்லது தெரியாத நகரம்).',
    'chip.location': 'நகரம்', 'chip.type': 'வகை', 'chip.exp': 'அனுபவம்', 'chip.salary': 'சம்பளம்', 'chip.fresher': 'புதியவர்', 'chip.keywords': 'சொற்கள்',
    'chip.upTo': '{n} வருடம் வரை', 'chip.from': '{n}+ வருடம்', 'chip.range': '{a}–{b} வருடம்', 'chip.salaryMin': '≥ {n} LPA',

    'job.views': '{n} பார்வைகள்', 'job.fresher': 'புதியவர்களுக்கு ஏற்றது', 'job.description': 'வேலை விவரம்', 'job.skills': 'தேவையான திறன்கள்',
    'job.profile': 'பணி', 'job.location': 'இடம்', 'job.type': 'வேலை வகை', 'job.experience': 'அனுபவம்', 'job.salary': 'சம்பளம்',
    'job.notDisclosed': 'குறிப்பிடப்படவில்லை', 'job.save': 'சேமி', 'job.saved': 'சேமிக்கப்பட்டது', 'job.share': 'பகிர்', 'job.copy': 'இணைப்பை நகலெடு',
    'job.copied': 'இணைப்பு நகலெடுக்கப்பட்டது!', 'job.apply': 'இப்போது விண்ணப்பி', 'job.applied': 'விண்ணப்பித்தது ✓', 'job.loginToApply': 'விண்ணப்பிக்க உள்நுழையவும்',
    'job.match': '{n}% பொருத்தம்', 'job.matchTitle': 'உங்கள் பொருத்த மதிப்பெண்', 'job.matchHint': 'தேவையான {total} திறன்களில் {matched} உங்களிடம் உள்ளன.',
    'job.youHave': 'உங்களிடம் உள்ளவை', 'job.missing': 'திறன் இடைவெளி - இவற்றைக் கற்றுக்கொள்ளுங்கள்', 'job.learn': 'கற்க',
    'job.gapGreat': 'அருமை! இந்த வேலைக்குத் தேவையான எல்லா திறன்களும் உங்களிடம் உள்ளன.',
    'job.addSkills': 'உங்கள் பொருத்தத்தைப் பார்க்க திறன்களைச் சேர்க்கவும் அல்லது ரெஸ்யூமைப் பதிவேற்றவும்.', 'job.goProfile': 'சுயவிவரத்துக்குச் செல்',
    'job.loginForMatch': 'பொருத்த மதிப்பெண் பார்க்க வேலை தேடுபவராக உள்நுழையவும்.',
    'job.interview': 'நேர்காணல் தயாரிப்பு', 'job.interviewHint': 'இந்தத் தொழில்நுட்பங்களுக்கு பொதுவாகக் கேட்கப்படும் கேள்விகள். சத்தமாகப் பதில் சொல்லிப் பழகுங்கள்.',
    'job.back': 'வேலைகளுக்குத் திரும்பு', 'job.deleteConfirm': 'இந்த வேலையை நிரந்தரமாக நீக்கவா? அதன் விண்ணப்பங்களும் நீக்கப்படும்.',
    'job.yourJob': 'இந்த வேலையை நீங்கள் பதிவிட்டீர்கள்', 'job.applicants': 'விண்ணப்பதாரர்களைப் பார்',

    'exp.fresher': 'புதியவர்', 'exp.years': '{n} வருட அனுபவம்',
    'ago.justNow': 'இப்போது', 'ago.hours': '{n} மணி முன்', 'ago.days': '{n} நாள் முன்', 'ago.months': '{n} மாதம் முன்',

    'apply.title': '{title} - விண்ணப்பம்', 'apply.cover': 'நிறுவனத்துக்கு ஒரு சிறு குறிப்பு (விருப்பம்)',
    'apply.coverPh': 'நீங்கள் ஏன் பொருத்தமானவர்? ஒரு ப்ராஜெக்ட் அல்லது திறனைக் குறிப்பிடுங்கள்.', 'apply.resume': 'ரெஸ்யூம்',
    'apply.noResume': 'இன்னும் ரெஸ்யூம் பதிவேற்றவில்லை. விண்ணப்பிக்கலாம், ஆனால் ரெஸ்யூம் இருந்தால் நல்லது.',
    'apply.uploadResume': 'ரெஸ்யூம் பதிவேற்று (PDF)', 'apply.submit': 'விண்ணப்பத்தை அனுப்பு', 'apply.submitting': 'அனுப்புகிறது…',
    'apply.success': 'விண்ணப்பம் அனுப்பப்பட்டது! "என் விண்ணப்பங்கள்" பகுதியில் கண்காணிக்கலாம்.',

    'auth.loginTitle': 'மீண்டும் வருக', 'auth.loginSub': 'விண்ணப்பிக்க, வேலைகளைச் சேமிக்க, கண்காணிக்க உள்நுழையவும்.',
    'auth.registerTitle': 'கணக்கை உருவாக்குங்கள்', 'auth.registerSub': 'வேலை தேடுபவர்களுக்கும் நிறுவனங்களுக்கும் இலவசம்.',
    'auth.email': 'மின்னஞ்சல்', 'auth.password': 'கடவுச்சொல்', 'auth.name': 'முழுப் பெயர்', 'auth.company': 'நிறுவனப் பெயர்',
    'auth.iam': 'நான் ஒரு', 'auth.seeker': 'வேலை தேடுபவர்', 'auth.employer': 'நிறுவனம் / பணியமர்த்துபவர்',
    'auth.noAccount': 'கணக்கு இல்லையா?', 'auth.haveAccount': 'ஏற்கனவே கணக்கு உள்ளதா?',
    'auth.demo': 'டெமோ கணக்கில் முயலுங்கள்:', 'auth.demoEmployer': 'டெமோ நிறுவனம்', 'auth.demoSeeker': 'டெமோ வேலை தேடுபவர்',
    'auth.submitLogin': 'உள்நுழை', 'auth.submitRegister': 'கணக்கை உருவாக்கு', 'auth.needRole': 'இந்தப் பக்கம் {role}களுக்கானது.',
    'auth.pleaseLogin': 'தொடர உள்நுழையவும்.',

    'profile.title': 'என் சுயவிவரம்', 'profile.sub': 'ஒவ்வொரு வேலையிலும் பொருத்த மதிப்பெண் உங்கள் திறன்களை வைத்தே கணக்கிடப்படும்.',
    'profile.resume': 'ரெஸ்யூம்', 'profile.upload': 'PDF பதிவேற்று', 'profile.replace': 'PDF மாற்று', 'profile.current': 'தற்போதைய ரெஸ்யூம்:',
    'profile.none': 'இன்னும் ரெஸ்யூம் பதிவேற்றவில்லை.', 'profile.reading': 'ரெஸ்யூமைப் படிக்கிறது…',
    'profile.extracted': 'உங்கள் ரெஸ்யூமில் {n} திறன்கள் கண்டறியப்பட்டன - கீழே சேர்க்கப்பட்டுள்ளன. சரிபார்த்துச் சேமியுங்கள்.',
    'profile.skills': 'என் திறன்கள்', 'profile.skillsHint': 'திறனை டைப் செய்து Enter அழுத்துங்கள். நீக்க அதைக் கிளிக் செய்யுங்கள்.',
    'profile.skillPh': 'உதா: react, docker, sql', 'profile.saved': 'சுயவிவரம் சேமிக்கப்பட்டது ✓', 'profile.suggest': 'பிரபல வேலைகளிலிருந்து பரிந்துரைகள்:',
    'profile.name': 'பெயர்', 'profile.company': 'நிறுவனம்', 'profile.pdfOnly': '2 MB-க்குக் குறைவான PDF கோப்பைத் தேர்ந்தெடுக்கவும்.',

    'apps.title': 'என் விண்ணப்பங்கள்', 'apps.sub': 'நீங்கள் விண்ணப்பித்த ஒவ்வொரு வேலையின் நிலையையும் கண்காணியுங்கள்.',
    'apps.empty': 'இன்னும் எந்த வேலைக்கும் விண்ணப்பிக்கவில்லை.', 'apps.browse': 'வேலைகளைப் பார்', 'apps.withdraw': 'திரும்பப் பெறு',
    'apps.withdrawConfirm': 'இந்த விண்ணப்பத்தைத் திரும்பப் பெறவா?', 'apps.appliedOn': 'விண்ணப்பித்தது {date}', 'apps.rejectedNote': 'இந்த முறை தேர்வாகவில்லை - தொடர்ந்து முயலுங்கள்!',

    'status.APPLIED': 'விண்ணப்பித்தது', 'status.SHORTLISTED': 'தேர்வுப்பட்டியல்', 'status.INTERVIEW': 'நேர்காணல்', 'status.SELECTED': 'தேர்வானது', 'status.REJECTED': 'நிராகரிக்கப்பட்டது',

    'emp.title': 'நிறுவன டாஷ்போர்டு', 'emp.sub': 'நீங்கள் பதிவிட்ட வேலைகளின் செயல்திறன்.', 'emp.jobs': 'பதிவிட்ட வேலைகள்', 'emp.views': 'மொத்த பார்வைகள்',
    'emp.applications': 'விண்ணப்பங்கள்', 'emp.conversion': 'விண்ணப்ப விகிதம்', 'emp.perJob': 'அதிகம் பார்க்கப்பட்ட வேலைகள்',
    'emp.pipeline': 'பணியமர்த்தல் நிலைகள்', 'emp.myJobs': 'என் வேலைகள்', 'emp.newJob': 'புதிய வேலை', 'emp.manage': 'விண்ணப்பதாரர்களை நிர்வகி',
    'emp.noJobs': 'இன்னும் வேலைகள் பதிவிடவில்லை.', 'emp.col.title': 'தலைப்பு', 'emp.col.views': 'பார்வைகள்', 'emp.col.apps': 'விண்ணப்பதாரர்கள்',
    'emp.col.posted': 'பதிவிட்டது', 'emp.col.actions': 'செயல்கள்',

    'kanban.title': 'விண்ணப்பதாரர்கள்', 'kanban.sub': 'நிலையை மாற்ற கார்டை வேறு நெடுவரிசைக்கு இழுங்கள். விண்ணப்பதாரருக்கு மின்னஞ்சல் செல்லும்.',
    'kanban.allJobs': 'எல்லா வேலைகளும்', 'kanban.empty': 'இன்னும் விண்ணப்பதாரர்கள் இல்லை.', 'kanban.resume': 'ரெஸ்யூம்', 'kanban.noResume': 'ரெஸ்யூம் இல்லை',
    'kanban.drop': 'இங்கே விடவும்', 'kanban.moveTo': 'நகர்த்து',

    'insights.title': 'சம்பள விவரங்கள்', 'insights.sub': 'JobSphere-ல் உள்ள தற்போதைய வேலைகளின் அடிப்படையில் (ஆண்டுக்கு லட்சம்).',
    'insights.byCity': 'நகர வாரியாக சராசரி சம்பளம்', 'insights.byRole': 'அதிக சம்பளம் தரும் பணிகள்', 'insights.topSkills': 'அதிகம் தேவைப்படும் திறன்கள்',
    'insights.byExp': 'அனுபவ வாரியாக சராசரி சம்பளம்', 'insights.jobs': '{n} வேலைகள்', 'insights.lpa': '{n} LPA',
    'insights.note': 'ஒவ்வொரு சம்பள வரம்பின் நடுமதிப்பின் சராசரி. சம்பளம் இல்லாத வேலைகள் சேர்க்கப்படவில்லை.',

    'fresher.title': 'புதியவர்கள் பகுதி', 'fresher.sub': 'இன்டர்ன்ஷிப் மற்றும் 0–1 வருட அனுபவம் தேவைப்படும் வேலைகள்.',
    'fresher.tipsTitle': 'முதல் வேலை பெற குறிப்புகள்',
    'fresher.tip1': '2–3 உண்மையான ப்ராஜெக்ட்களை உருவாக்கி, தெளிவான README-உடன் GitHub-ல் வையுங்கள்.',
    'fresher.tip2': 'ரெஸ்யூமை ஒரு பக்கத்துக்குள் வைத்து, வேலைக்குப் பொருந்தும் திறன்களைக் குறிப்பிடுங்கள்.',
    'fresher.tip3': 'அடுத்து என்ன கற்கலாம் என்று அறிய ஒவ்வொரு வேலையின் பொருத்த மதிப்பெண்ணைப் பயன்படுத்துங்கள்.',
    'fresher.tip4': 'ஒவ்வொரு வேலைப் பக்கத்திலும் உள்ள நேர்காணல் கேள்விகளுக்குப் பயிற்சி செய்யுங்கள்.',
    'fresher.tip5': 'சீக்கிரம் விண்ணப்பியுங்கள் - முதல் வாரத்தில்தான் அதிக கவனம் கிடைக்கும்.',
    'fresher.jobs': 'புதியவர்களுக்கு ஏற்ற வேலைகள்',

    'saved.title': 'சேமித்த வேலைகள்', 'saved.sub': 'நீங்கள் சேமித்த வேலைகள் (இந்த உலாவியில்).', 'saved.empty': 'இன்னும் சேமித்தவை இல்லை. எந்த வேலையிலும் இதயக் குறியைத் தட்டுங்கள்.',

    'create.title': 'புதிய வேலையைப் பதிவிடு', 'create.sub': 'வேலையை வெளியிட கீழே உள்ள விவரங்களை நிரப்புங்கள்.', 'create.submit': 'வேலையை வெளியிடு',
    'edit.title': 'வேலையைத் திருத்து', 'edit.sub': 'விவரங்களை மாற்றிச் சேமியுங்கள்.', 'edit.submit': 'மாற்றங்களைச் சேமி',
    'form.title': 'வேலைத் தலைப்பு', 'form.company': 'நிறுவனம்', 'form.profile': 'பணி', 'form.location': 'இடம்', 'form.type': 'வேலை வகை',
    'form.exp': 'அனுபவம் (வருடங்கள்)', 'form.salary': 'சம்பளம்', 'form.techs': 'தொழில்நுட்பங்கள்', 'form.techsHint': 'காற்புள்ளியால் பிரிக்கவும், உதா: java, spring boot, react',
    'form.desc': 'விவரம்', 'form.descPh': 'பணி, பொறுப்புகள், தேவைகளை விவரிக்கவும்…',
    'form.err.title': 'வேலைத் தலைப்பு அவசியம்.', 'form.err.company': 'நிறுவனப் பெயர் அவசியம்.', 'form.err.exp': 'அனுபவம் 0 அல்லது அதற்கு மேல் இருக்க வேண்டும்.',
  },
}

export function translate(lang, key, params) {
  let text = DICT[lang]?.[key] ?? DICT.en[key] ?? key
  if (params) {
    for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, v)
  }
  return text
}
