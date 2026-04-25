import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  INITIAL_CONTACTS, INITIAL_DEALS, INITIAL_ACTIVITIES,
  INITIAL_EMAILS, INITIAL_REMINDERS, USERS
} from '../data/mockData';

const CRMContext = createContext(null);

export function CRMProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [contacts, setContacts]     = useState(INITIAL_CONTACTS);
  const [deals, setDeals]           = useState(INITIAL_DEALS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [emails, setEmails]         = useState(INITIAL_EMAILS);
  const [reminders, setReminders]   = useState(INITIAL_REMINDERS);

  const [notification, setNotification] = useState(null);

  const showNotif = useCallback((msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3200);
  }, []);

  // AUTH
  const login = (email, password) => {
    const user = USERS.find(u => u.email === email);
    if (user && password === 'nexcrm2026') {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid email or password. Try: alex@nexcrm.io / nexcrm2026');
    }
  };
  const logout = () => { setIsAuthenticated(false); };

  // CONTACTS
  const addContact = (c) => {
    const nc = { ...c, id: Date.now(), owner: currentUser.id };
    setContacts(p => [...p, nc]);
    showNotif(`Contact "${nc.name}" added`);
    return nc;
  };
  const updateContact = (id, data) => {
    setContacts(p => p.map(c => c.id === id ? { ...c, ...data } : c));
    showNotif('Contact updated');
  };
  const deleteContact = (id) => {
    setContacts(p => p.filter(c => c.id !== id));
    showNotif('Contact deleted', 'error');
  };

  // DEALS
  const addDeal = (d) => {
    const nd = { ...d, id: Date.now(), owner: currentUser.id };
    setDeals(p => [...p, nd]);
    showNotif(`Deal "${nd.name}" created`);
    return nd;
  };
  const updateDeal = (id, data) => {
    setDeals(p => p.map(d => d.id === id ? { ...d, ...data } : d));
    showNotif('Deal updated');
  };
  const deleteDeal = (id) => {
    setDeals(p => p.filter(d => d.id !== id));
    showNotif('Deal deleted', 'error');
  };
  const moveDeal = (id, stage) => {
    setDeals(p => p.map(d => d.id === id ? { ...d, stage } : d));
  };

  // ACTIVITIES
  const addActivity = (a) => {
    const na = { ...a, id: Date.now(), owner: currentUser.id, done: false, date: a.date || new Date().toISOString().slice(0,10) };
    setActivities(p => [...p, na]);
    showNotif(`Activity "${na.title}" logged`);
    return na;
  };
  const toggleActivity = (id) => {
    setActivities(p => p.map(a => a.id === id ? { ...a, done: !a.done } : a));
  };
  const deleteActivity = (id) => {
    setActivities(p => p.filter(a => a.id !== id));
  };

  // EMAILS
  const sendEmail = (e) => {
    const ne = { ...e, id: Date.now(), date: new Date().toISOString().slice(0,10), read: true, direction: 'outbound' };
    setEmails(p => [...p, ne]);
    showNotif('Email sent successfully');
    return ne;
  };
  const markEmailRead = (id) => {
    setEmails(p => p.map(e => e.id === id ? { ...e, read: true } : e));
  };

  // REMINDERS
  const addReminder = (r) => {
    const nr = { ...r, id: Date.now(), done: false };
    setReminders(p => [...p, nr]);
    showNotif('Reminder set');
    return nr;
  };
  const toggleReminder = (id) => {
    setReminders(p => p.map(r => r.id === id ? { ...r, done: !r.done } : r));
  };
  const deleteReminder = (id) => {
    setReminders(p => p.filter(r => r.id !== id));
  };

  // HELPERS
  const getContact = (id) => contacts.find(c => c.id === id);
  const getDeal = (id) => deals.find(d => d.id === id);
  const getUser = (id) => USERS.find(u => u.id === id);
  const getDealsForContact = (cid) => deals.filter(d => d.contactId === cid);
  const getActivitiesForDeal = (did) => activities.filter(a => a.dealId === did);
  const getEmailsForContact = (cid) => emails.filter(e => e.contactId === cid);
  const getRemindersForDeal = (did) => reminders.filter(r => r.dealId === did);

  const unreadEmails = emails.filter(e => !e.read && e.direction === 'inbound').length;
  const pendingReminders = reminders.filter(r => !r.done && r.dueDate <= new Date().toISOString().slice(0,10)).length;

  return (
    <CRMContext.Provider value={{
      currentUser, isAuthenticated, loginError, login, logout,
      contacts, addContact, updateContact, deleteContact,
      deals, addDeal, updateDeal, deleteDeal, moveDeal,
      activities, addActivity, toggleActivity, deleteActivity,
      emails, sendEmail, markEmailRead,
      reminders, addReminder, toggleReminder, deleteReminder,
      getContact, getDeal, getUser, getDealsForContact,
      getActivitiesForDeal, getEmailsForContact, getRemindersForDeal,
      unreadEmails, pendingReminders,
      notification, showNotif, USERS,
    }}>
      {children}
    </CRMContext.Provider>
  );
}

export const useCRM = () => useContext(CRMContext);
