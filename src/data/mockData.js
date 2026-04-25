export const STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export const STAGE_COLORS = {
  Lead: '#6c63ff',
  Qualified: '#38bdf8',
  Proposal: '#f5c542',
  Negotiation: '#fb923c',
  Won: '#22d3a5',
  Lost: '#ff5e7d',
};

export const USERS = [
  { id: 1, name: 'Alex Morgan', role: 'Sales Manager', email: 'alex@nexcrm.io', avatar: 'AM' },
  { id: 2, name: 'Jordan Lee',  role: 'Account Executive', email: 'jordan@nexcrm.io', avatar: 'JL' },
  { id: 3, name: 'Sam Rivera',  role: 'BDR', email: 'sam@nexcrm.io', avatar: 'SR' },
];

export const INITIAL_CONTACTS = [
  { id: 1, name: 'Sara Mitchell',  company: 'Acme Corp',       email: 'sara@acme.com',        phone: '+1 555-0101', status: 'Active',   tag: 'Enterprise', owner: 1 },
  { id: 2, name: 'James Okafor',   company: 'TechFlow',        email: 'james@techflow.io',    phone: '+1 555-0102', status: 'Active',   tag: 'SaaS',       owner: 2 },
  { id: 3, name: 'Lena Russo',     company: 'Bright Media',    email: 'lena@brightmedia.co',  phone: '+1 555-0103', status: 'Prospect', tag: 'Agency',     owner: 1 },
  { id: 4, name: 'David Chen',     company: 'Nexus Systems',   email: 'david@nexus.dev',      phone: '+1 555-0104', status: 'Won',      tag: 'Enterprise', owner: 3 },
  { id: 5, name: 'Mia Thompson',   company: 'Orbit Analytics', email: 'mia@orbit.ai',         phone: '+1 555-0105', status: 'Active',   tag: 'SaaS',       owner: 2 },
  { id: 6, name: 'Raj Patel',      company: 'Spark Retail',    email: 'raj@sparkretail.com',  phone: '+1 555-0106', status: 'Prospect', tag: 'Retail',     owner: 1 },
  { id: 7, name: 'Anna Kowalski',  company: 'CloudBase',       email: 'anna@cloudbase.io',    phone: '+1 555-0107', status: 'Active',   tag: 'SaaS',       owner: 3 },
  { id: 8, name: 'Marcus Bell',    company: 'SwiftPay',        email: 'marcus@swiftpay.co',   phone: '+1 555-0108', status: 'Lost',     tag: 'Fintech',    owner: 2 },
];

export const INITIAL_DEALS = [
  { id: 1,  name: 'Acme Corp Website Revamp',   contactId: 1, value: 18500, stage: 'Proposal',    closeDate: '2026-05-15', owner: 1, probability: 60 },
  { id: 2,  name: 'TechFlow SaaS Integration',  contactId: 2, value: 42000, stage: 'Negotiation', closeDate: '2026-05-01', owner: 2, probability: 75 },
  { id: 3,  name: 'Bright Media Campaign',       contactId: 3, value: 9800,  stage: 'Lead',        closeDate: '2026-06-10', owner: 1, probability: 20 },
  { id: 4,  name: 'Nexus ERP Deployment',        contactId: 4, value: 67000, stage: 'Won',         closeDate: '2026-04-01', owner: 3, probability: 100 },
  { id: 5,  name: 'Orbit Analytics Setup',       contactId: 5, value: 14200, stage: 'Qualified',   closeDate: '2026-05-20', owner: 2, probability: 40 },
  { id: 6,  name: 'Spark Retail POS',            contactId: 6, value: 31000, stage: 'Lead',        closeDate: '2026-06-30', owner: 1, probability: 15 },
  { id: 7,  name: 'CloudBase Migration',         contactId: 7, value: 52000, stage: 'Proposal',    closeDate: '2026-05-10', owner: 3, probability: 55 },
  { id: 8,  name: 'SwiftPay Gateway',            contactId: 8, value: 7500,  stage: 'Lost',        closeDate: '2026-03-30', owner: 2, probability: 0  },
];

export const INITIAL_ACTIVITIES = [
  { id: 1,  dealId: 1, contactId: 1, type: 'call',    title: 'Discovery call',           note: 'Discussed project scope and timeline.',       date: '2026-04-14', done: true,  owner: 1 },
  { id: 2,  dealId: 2, contactId: 2, type: 'email',   title: 'Sent proposal email',      note: 'Attached PDF proposal for SaaS integration.',  date: '2026-04-13', done: true,  owner: 2 },
  { id: 3,  dealId: 1, contactId: 1, type: 'meeting', title: 'Demo presentation',        note: 'Showed live product demo to stakeholders.',    date: '2026-04-16', done: false, owner: 1 },
  { id: 4,  dealId: 5, contactId: 5, type: 'task',    title: 'Send analytics report',    note: 'Prepare Q1 analytics report for Mia.',        date: '2026-04-17', done: false, owner: 2 },
  { id: 5,  dealId: 7, contactId: 7, type: 'call',    title: 'Follow-up call',           note: 'Discuss CloudBase server specs.',              date: '2026-04-15', done: true,  owner: 3 },
  { id: 6,  dealId: 3, contactId: 3, type: 'email',   title: 'Introduction email',       note: 'First outreach to Bright Media.',             date: '2026-04-18', done: false, owner: 1 },
  { id: 7,  dealId: 2, contactId: 2, type: 'meeting', title: 'Contract review meeting',  note: 'Legal team reviewing contract terms.',        date: '2026-04-20', done: false, owner: 2 },
  { id: 8,  dealId: 6, contactId: 6, type: 'task',    title: 'Prepare POS demo',         note: 'Set up demo environment for Spark Retail.',   date: '2026-04-19', done: false, owner: 1 },
];

export const INITIAL_EMAILS = [
  { id: 1,  contactId: 1, subject: 'Re: Website Revamp Proposal',     preview: 'Hi Alex, thanks for sending the proposal over. We reviewed...',      date: '2026-04-14', read: true,  direction: 'inbound'  },
  { id: 2,  contactId: 2, subject: 'SaaS Integration - Next Steps',   preview: 'James, following up on our call. Attached is the integration doc...', date: '2026-04-13', read: true,  direction: 'outbound' },
  { id: 3,  contactId: 3, subject: 'Introduction - Bright Media',     preview: 'Hi Lena, I wanted to reach out about potential campaign support...', date: '2026-04-18', read: false, direction: 'outbound' },
  { id: 4,  contactId: 5, subject: 'Analytics Dashboard - Q1 Report', preview: 'Mia, please find attached the Q1 analytics summary we discussed...', date: '2026-04-11', read: true,  direction: 'outbound' },
  { id: 5,  contactId: 7, subject: 'CloudBase Migration Timeline',    preview: 'Anna, following our call, here is the proposed migration timeline...',date: '2026-04-15', read: false, direction: 'inbound'  },
  { id: 6,  contactId: 1, subject: 'Questions about the proposal',    preview: 'Hey, we had a few more questions about the revamp scope...',          date: '2026-04-16', read: false, direction: 'inbound'  },
];

export const INITIAL_REMINDERS = [
  { id: 1, title: 'Follow up with Sara Mitchell',    dueDate: '2026-04-21', time: '09:00', dealId: 1, contactId: 1, priority: 'high',   done: false },
  { id: 2, title: 'Send contract to TechFlow',        dueDate: '2026-04-22', time: '14:00', dealId: 2, contactId: 2, priority: 'high',   done: false },
  { id: 3, title: 'Prepare Orbit demo environment',   dueDate: '2026-04-23', time: '10:00', dealId: 5, contactId: 5, priority: 'medium', done: false },
  { id: 4, title: 'Check in with Raj Patel',          dueDate: '2026-04-25', time: '11:00', dealId: 6, contactId: 6, priority: 'low',    done: false },
  { id: 5, title: 'Review CloudBase specs',           dueDate: '2026-04-20', time: '15:30', dealId: 7, contactId: 7, priority: 'medium', done: true  },
];
