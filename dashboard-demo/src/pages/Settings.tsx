import React, { useState } from 'react';
import {
  User,
  CreditCard,
  Users,
  Key,
  Camera,
  Copy,
  RefreshCw,
  Plus,
  Trash2,
  Shield,
  CheckCircle,
  Bell,
  Globe,
  Download,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PageContainer } from '../components/layout/PageContainer';
import { cn } from '../lib/utils';

type Tab = 'profile' | 'billing' | 'team' | 'api';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'profile', label: 'Profile', icon: <User size={15} /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard size={15} /> },
  { id: 'team', label: 'Team', icon: <Users size={15} /> },
  { id: 'api', label: 'API & Keys', icon: <Key size={15} /> },
];

const teamMembers = [
  { id: 1, name: 'Jane Doe', email: 'jane@atria.io', role: 'Owner', avatar: 'JD', color: '#FF6B2B', status: 'active' },
  { id: 2, name: 'Alex Kim', email: 'alex@atria.io', role: 'Admin', avatar: 'AK', color: '#1677FF', status: 'active' },
  { id: 3, name: 'Sam Rivera', email: 'sam@atria.io', role: 'Editor', avatar: 'SR', color: '#52C41A', status: 'active' },
  { id: 4, name: 'Morgan Lee', email: 'morgan@atria.io', role: 'Viewer', avatar: 'ML', color: '#722ED1', status: 'pending' },
];

const apiKeys = [
  { id: 1, name: 'Production Key', key: 'atria_live_sk_••••••••••••••••4a2f', created: '2025-01-15', lastUsed: '2 hours ago', scope: 'Full Access' },
  { id: 2, name: 'Analytics Read', key: 'atria_live_sk_••••••••••••••••8b1c', created: '2025-02-20', lastUsed: '1 day ago', scope: 'Read Only' },
];

function ProfileTab() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5">
      <Card title="Personal Information" subtitle="Update your profile details">
        <div className="flex items-center gap-5 mb-6 pb-6 border-b border-[#F5F5F5]">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
              JD
            </div>
            <button
              className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border border-[#E8E8E8] rounded-full flex items-center justify-center text-[#595959] hover:text-[#FF6B2B] hover:border-[#FF6B2B] shadow-sm transition-all duration-150"
              aria-label="Change avatar"
            >
              <Camera size={13} />
            </button>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#262626]">Jane Doe</p>
            <p className="text-xs text-[#8C8C8C]">jane@atria.io</p>
            <Button variant="default" size="sm" className="mt-2">
              Change Photo
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="First Name" defaultValue="Jane" fullWidth />
          <Input label="Last Name" defaultValue="Doe" fullWidth />
          <Input label="Email Address" type="email" defaultValue="jane@atria.io" fullWidth />
          <Input label="Phone Number" type="tel" defaultValue="+1 (555) 234-5678" fullWidth />
          <div className="sm:col-span-2">
            <Input label="Company" defaultValue="Atria Inc." fullWidth />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-[#262626] block mb-1">Bio</label>
            <textarea
              className="w-full h-24 px-3 py-2 text-sm border border-[#D9D9D9] rounded-md outline-none resize-none text-[#262626] placeholder:text-[#BFBFBF] hover:border-[#FF8044] focus:border-[#FF6B2B] transition-all duration-150"
              style={{ boxShadow: 'none' }}
              defaultValue="Head of Marketing at Atria — scaling high-performance ad campaigns."
              onFocus={(e) => { (e.target as HTMLTextAreaElement).style.boxShadow = '0 0 0 2px rgba(255, 107, 43, 0.1)'; }}
              onBlur={(e) => { (e.target as HTMLTextAreaElement).style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-[#F5F5F5]">
          <Button variant="primary" onClick={handleSave} icon={saved ? <CheckCircle size={14} /> : undefined}>
            {saved ? 'Saved!' : 'Save Changes'}
          </Button>
          <Button variant="default">Discard</Button>
        </div>
      </Card>

      <Card title="Notifications" subtitle="Control how you receive alerts">
        <div className="space-y-4">
          {[
            { label: 'Campaign budget alerts', desc: 'Get notified when campaigns hit daily/monthly caps', enabled: true },
            { label: 'Performance reports', desc: 'Weekly and monthly summary reports via email', enabled: true },
            { label: 'AI insights', desc: 'Receive new AI-generated optimization recommendations', enabled: true },
            { label: 'Team activity', desc: 'Notifications for team member actions and changes', enabled: false },
            { label: 'Billing & invoices', desc: 'Payment confirmations and upcoming renewals', enabled: true },
          ].map((item) => (
            <div key={item.label} className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#8C8C8C]">
                  <Bell size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#262626]">{item.label}</p>
                  <p className="text-xs text-[#8C8C8C]">{item.desc}</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input type="checkbox" defaultChecked={item.enabled} className="sr-only peer" />
                <div className="w-9 h-5 bg-[#D9D9D9] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#FF6B2B]"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Security" subtitle="Manage your password and authentication">
        <div className="space-y-4">
          <Input label="Current Password" type="password" placeholder="••••••••" fullWidth />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="New Password" type="password" placeholder="••••••••" fullWidth />
            <Input label="Confirm New Password" type="password" placeholder="••••••••" fullWidth />
          </div>
          <div className="flex items-center gap-2 p-3 bg-[#F6FFED] border border-[#B7EB8F] rounded-lg">
            <Shield size={15} className="text-[#52C41A] flex-shrink-0" />
            <p className="text-xs text-[#389E0D]">Two-factor authentication is enabled on your account.</p>
          </div>
          <Button variant="default" size="md">Update Password</Button>
        </div>
      </Card>
    </div>
  );
}

function BillingTab() {
  return (
    <div className="space-y-5">
      {/* Current Plan */}
      <Card title="Current Plan">
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#FFF2EC] to-[#FFF8F5] border border-[#FFD0B5] rounded-xl mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base font-bold text-[#262626]">Pro Plan</span>
              <span className="px-2 py-0.5 bg-[#FF6B2B] text-white text-[11px] font-medium rounded-full">Current</span>
            </div>
            <p className="text-sm text-[#595959]">$299/month · Up to 20 campaigns · 5 team members</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[#FF6B2B]">$299</p>
            <p className="text-xs text-[#8C8C8C]">per month</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            { label: 'Campaigns', used: 8, total: 20 },
            { label: 'Team Members', used: 4, total: 5 },
            { label: 'Storage', used: 68, total: 100, unit: 'GB' },
          ].map((s) => (
            <div key={s.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-[#8C8C8C]">{s.label}</span>
                <span className="text-xs font-medium text-[#262626]">{s.used}{s.unit ?? ''} / {s.total}{s.unit ?? ''}</span>
              </div>
              <div className="h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(s.used / s.total) * 100}%`,
                    backgroundColor: s.used / s.total > 0.8 ? '#FAAD14' : '#FF6B2B',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button variant="primary" size="md">Upgrade to Enterprise</Button>
          <Button variant="default" size="md">Manage Plan</Button>
        </div>
      </Card>

      {/* Payment Method */}
      <Card title="Payment Method">
        <div className="flex items-center justify-between p-4 border border-[#E8E8E8] rounded-xl mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-[#1A1F71] rounded-md flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">VISA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-[#262626]">Visa ending in 4242</p>
              <p className="text-xs text-[#8C8C8C]">Expires 08/2027</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#F6FFED] text-[#389E0D] text-[11px] font-medium rounded-full border border-[#B7EB8F]">Default</span>
            <Button variant="default" size="sm">Update</Button>
          </div>
        </div>
        <Button variant="default" size="md" icon={<Plus size={14} />}>Add Payment Method</Button>
      </Card>

      {/* Billing History */}
      <Card title="Billing History" noPadding>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#F0F0F0] bg-[#FAFAFA]">
              {['Date', 'Description', 'Amount', 'Status', ''].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { date: 'Mar 1, 2025', desc: 'Pro Plan — Monthly', amount: '$299.00', status: 'paid' },
              { date: 'Feb 1, 2025', desc: 'Pro Plan — Monthly', amount: '$299.00', status: 'paid' },
              { date: 'Jan 1, 2025', desc: 'Pro Plan — Monthly', amount: '$299.00', status: 'paid' },
              { date: 'Dec 1, 2024', desc: 'Pro Plan — Monthly', amount: '$299.00', status: 'paid' },
            ].map((inv) => (
              <tr key={inv.date} className="border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-100">
                <td className="px-5 py-3.5 text-[#595959]">{inv.date}</td>
                <td className="px-5 py-3.5 text-[#262626]">{inv.desc}</td>
                <td className="px-5 py-3.5 font-medium text-[#262626]">{inv.amount}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[#F6FFED] text-[#389E0D]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#52C41A]" />
                    Paid
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <Button variant="ghost" size="sm" icon={<Download size={12} />}>PDF</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function TeamTab() {
  return (
    <div className="space-y-5">
      <Card
        title="Team Members"
        subtitle={`${teamMembers.length} members`}
        actions={
          <Button variant="primary" size="sm" icon={<Plus size={13} />}>Invite Member</Button>
        }
        noPadding
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#F0F0F0] bg-[#FAFAFA]">
              {['Member', 'Role', 'Status', 'Last Active', ''].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((m) => (
              <tr key={m.id} className="border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-100">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-[#262626]">{m.name}</p>
                      <p className="text-xs text-[#8C8C8C]">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <select className="text-xs border border-[#D9D9D9] rounded-md px-2 py-1.5 text-[#595959] bg-white outline-none hover:border-[#FF8044] transition-colors duration-150">
                    {['Owner', 'Admin', 'Editor', 'Viewer'].map((r) => (
                      <option key={r} selected={r === m.role}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="px-5 py-3.5">
                  {m.status === 'active' ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[#F6FFED] text-[#389E0D]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#52C41A]" />Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[#FFFBE6] text-[#D48806]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FAAD14]" />Pending
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5 text-xs text-[#8C8C8C]">
                  {m.status === 'active' ? '2 hours ago' : 'Invite sent'}
                </td>
                <td className="px-5 py-3.5">
                  {m.role !== 'Owner' && (
                    <button className="p-1.5 rounded-md text-[#8C8C8C] hover:bg-[#FFF1F0] hover:text-[#FF4D4F] transition-colors duration-100">
                      <Trash2 size={14} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Workspace Settings">
        <div className="space-y-4">
          <Input label="Workspace Name" defaultValue="Atria Inc." fullWidth />
          <div>
            <label className="text-sm font-medium text-[#262626] block mb-1">Default Timezone</label>
            <div className="flex items-center gap-2 h-8 px-3 bg-white border border-[#D9D9D9] rounded-md hover:border-[#FF8044] transition-colors duration-150">
              <Globe size={14} className="text-[#8C8C8C]" />
              <select className="flex-1 text-sm text-[#262626] bg-transparent outline-none">
                <option>America/New_York (UTC-5)</option>
                <option>America/Los_Angeles (UTC-8)</option>
                <option>Europe/London (UTC+0)</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button variant="primary" size="md">Save Changes</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ApiTab() {
  const [copied, setCopied] = useState<number | null>(null);

  const handleCopy = (id: number) => {
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-5">
      <Card title="API Keys" subtitle="Manage your API access tokens" actions={
        <Button variant="primary" size="sm" icon={<Plus size={13} />}>Create Key</Button>
      }>
        <div className="space-y-4">
          {apiKeys.map((key) => (
            <div key={key.id} className="border border-[#E8E8E8] rounded-xl p-4">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <Key size={14} className="text-[#FF6B2B]" />
                    <p className="text-sm font-semibold text-[#262626]">{key.name}</p>
                    <span className="px-1.5 py-0.5 bg-[#F5F5F5] text-[#595959] text-[11px] rounded-md">{key.scope}</span>
                  </div>
                  <p className="text-xs text-[#8C8C8C]">Created {key.created} · Last used {key.lastUsed}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button variant="default" size="sm" icon={<RefreshCw size={12} />}>Rotate</Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 size={12} />}
                    className="text-[#FF4D4F] hover:bg-[#FFF1F0]"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-[#F5F5F5] rounded-lg">
                <code className="flex-1 text-xs text-[#595959] font-mono truncate">{key.key}</code>
                <button
                  onClick={() => handleCopy(key.id)}
                  className={cn(
                    'flex items-center gap-1.5 px-2 py-1 rounded-md text-xs transition-all duration-150',
                    copied === key.id
                      ? 'bg-[#F6FFED] text-[#52C41A]'
                      : 'bg-white border border-[#D9D9D9] text-[#595959] hover:border-[#FF6B2B] hover:text-[#FF6B2B]',
                  )}
                >
                  {copied === key.id ? <CheckCircle size={12} /> : <Copy size={12} />}
                  {copied === key.id ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Webhooks" subtitle="Configure event-driven integrations">
        <div className="border border-dashed border-[#D9D9D9] rounded-xl p-8 flex flex-col items-center gap-3 text-center hover:border-[#FF6B2B] transition-colors duration-150">
          <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] flex items-center justify-center">
            <Globe size={20} className="text-[#8C8C8C]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#595959]">No webhooks configured</p>
            <p className="text-xs text-[#8C8C8C] mt-0.5">Receive real-time events to your endpoint</p>
          </div>
          <Button variant="default" size="sm" icon={<Plus size={13} />}>Add Webhook</Button>
        </div>
      </Card>

      <Card title="API Documentation">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { title: 'Getting Started', desc: 'Authentication, rate limits, and basic usage', color: '#FF6B2B' },
            { title: 'Campaigns API', desc: 'Create, read, update, and delete campaigns', color: '#1677FF' },
            { title: 'Analytics API', desc: 'Retrieve performance metrics and reports', color: '#52C41A' },
            { title: 'Creatives API', desc: 'Upload and manage ad creatives at scale', color: '#722ED1' },
          ].map((doc) => (
            <a
              key={doc.title}
              href="#"
              className="flex items-start gap-3 p-4 border border-[#E8E8E8] rounded-xl hover:border-[#FF6B2B] hover:shadow-sm transition-all duration-150 group"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: doc.color + '18', color: doc.color }}
              >
                <Key size={14} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#262626] group-hover:text-[#FF6B2B] transition-colors duration-150">{doc.title}</p>
                <p className="text-xs text-[#8C8C8C] mt-0.5">{doc.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  const tabContent = {
    profile: <ProfileTab />,
    billing: <BillingTab />,
    team: <TeamTab />,
    api: <ApiTab />,
  };

  return (
    <PageContainer title="Settings" subtitle="Manage your account, team, and integrations">

      {/* Tab Bar */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl shadow-sm">
        <div className="flex items-center border-b border-[#F0F0F0] px-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition-all duration-150 -mb-px',
                activeTab === tab.id
                  ? 'text-[#FF6B2B] border-[#FF6B2B]'
                  : 'text-[#595959] border-transparent hover:text-[#262626]',
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {tabContent[activeTab]}
        </div>
      </div>
    </PageContainer>
  );
};
