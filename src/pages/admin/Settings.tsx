import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Clock3, MapPin, Save, Store } from 'lucide-react';

interface BusinessSettings {
  businessName: string;
  phone: string;
  address: string;
  instagram: string;
  deliveryAreas: string;
  acceptingOrders: boolean;
}

const defaultSettings: BusinessSettings = {
  businessName: 'Asante Eatery',
  phone: '068 231 1109',
  address: 'CE1, Vanderbijlpark, Gauteng',
  instagram: '@asante_eatery',
  deliveryAreas: 'Vanderbijlpark, Sharpeville, Bedworth Park, Vereeniging, Bophelong',
  acceptingOrders: true,
};

function readSettings(): BusinessSettings {
  try {
    const saved = localStorage.getItem('asante_business_settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) as Partial<BusinessSettings> } : defaultSettings;
  } catch (error) {
    console.error('Could not read saved demo business settings; loading defaults instead.', error);
    return defaultSettings;
  }
}

export default function AdminSettings() {
  const [settings, setSettings] = useState<BusinessSettings>(readSettings);
  const [notice, setNotice] = useState('');

  const saveSettings = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem('asante_business_settings', JSON.stringify(settings));
    setNotice('Business settings saved in this browser.');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div><p className="text-sm font-semibold text-brand-orange">CONFIGURATION</p><h1 className="mt-1 font-display text-3xl font-bold">Business settings</h1><p className="mt-1 text-sm text-gray-500">Manage the details customers see and your demo ordering availability.</p></div>
      {notice && <p role="status" className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-800"><Check className="h-4 w-4" />{notice}</p>}
      <form onSubmit={saveSettings} className="space-y-5">
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-brand-orange"><Store className="h-5 w-5" /></span><div><h2 className="font-display text-xl font-bold">Store profile</h2><p className="text-sm text-gray-500">Your public-facing business information.</p></div></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Business name<input required value={settings.businessName} onChange={event => setSettings({ ...settings, businessName: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
            <label className="text-sm font-semibold">WhatsApp / phone<input required value={settings.phone} onChange={event => setSettings({ ...settings, phone: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
            <label className="text-sm font-semibold sm:col-span-2">Business address<input required value={settings.address} onChange={event => setSettings({ ...settings, address: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
            <label className="text-sm font-semibold sm:col-span-2">Instagram handle<input value={settings.instagram} onChange={event => setSettings({ ...settings, instagram: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
          </div>
        </section>
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><MapPin className="h-5 w-5" /></span><div><h2 className="font-display text-xl font-bold">Delivery coverage</h2><p className="text-sm text-gray-500">Tell customers which local areas are in range.</p></div></div>
          <label className="mt-5 block text-sm font-semibold">Areas, separated by commas<textarea rows={3} value={settings.deliveryAreas} onChange={event => setSettings({ ...settings, deliveryAreas: event.target.value })} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-brand-orange" /></label>
        </section>
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700"><Clock3 className="h-5 w-5" /></span><div><h2 className="font-semibold">Accepting orders</h2><p className="text-sm text-gray-500">Show whether the kitchen is open for new demo orders.</p></div></div>
          <button type="button" role="switch" aria-checked={settings.acceptingOrders} onClick={() => setSettings({ ...settings, acceptingOrders: !settings.acceptingOrders })} className={`relative h-7 w-12 rounded-full transition ${settings.acceptingOrders ? 'bg-green-600' : 'bg-gray-300'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${settings.acceptingOrders ? 'left-6' : 'left-1'}`} /></button>
        </section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-400">Demo settings are stored in this browser and do not update a live store.</p>
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"><Save className="h-4 w-4" /> Save settings</button>
        </div>
      </form>
    </div>
  );
}
