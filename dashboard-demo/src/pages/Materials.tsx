import React, { useState } from 'react';
import {
  Upload,
  Search,
  Grid,
  List,
  Filter,
  MoreHorizontal,
  Download,
  Trash2,
  Edit2,
  Eye,
  Film,
  Image as ImageIcon,
  Layout,
  Plus,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { PageContainer } from '../components/layout/PageContainer';
import { materials, type Material } from '../data/mockData';
import { cn } from '../lib/utils';

const typeIcons: Record<Material['type'], React.ReactNode> = {
  image: <ImageIcon size={14} />,
  video: <Film size={14} />,
  banner: <Layout size={14} />,
};

const typeLabels: Record<Material['type'], string> = {
  image: 'Image',
  video: 'Video',
  banner: 'Banner',
};

const typeFilters = [
  { value: 'all', label: 'All Types' },
  { value: 'image', label: 'Images' },
  { value: 'video', label: 'Videos' },
  { value: 'banner', label: 'Banners' },
];

function MaterialCard({ material, onPreview }: { material: Material; onPreview: (m: Material) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-[#E8E8E8] overflow-hidden hover:shadow-md transition-all duration-200 group">
      {/* Thumbnail */}
      <div
        className="h-40 relative flex items-center justify-center cursor-pointer"
        style={{ backgroundColor: material.thumbnailColor + '22' }}
        onClick={() => onPreview(material)}
      >
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center opacity-60 group-hover:opacity-80 transition-opacity duration-150"
          style={{ backgroundColor: material.thumbnailColor + '33', color: material.thumbnailColor }}
        >
          {material.type === 'video' ? <Film size={28} /> : material.type === 'banner' ? <Layout size={28} /> : <ImageIcon size={28} />}
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-[#262626] hover:text-[#FF6B2B] transition-colors duration-150"
            onClick={(e) => { e.stopPropagation(); onPreview(material); }}
          >
            <Eye size={14} />
          </button>
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-[#262626] hover:text-[#FF6B2B] transition-colors duration-150">
            <Download size={14} />
          </button>
        </div>

        {/* Type badge */}
        <div className="absolute top-2.5 left-2.5">
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-white"
            style={{ backgroundColor: material.thumbnailColor }}
          >
            {typeIcons[material.type]}
            {typeLabels[material.type]}
          </span>
        </div>

        {/* Performance badge */}
        <div className="absolute top-2.5 right-2.5">
          <Badge variant={material.performance} label={material.performance === 'high' ? 'High' : material.performance === 'medium' ? 'Med' : 'Low'} showDot={false} className="text-[11px]" />
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="text-sm font-medium text-[#262626] leading-snug line-clamp-2 flex-1">{material.name}</p>
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="p-1 rounded-md text-[#8C8C8C] hover:bg-[#F0F0F0] hover:text-[#262626] transition-colors duration-100"
            >
              <MoreHorizontal size={14} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-[#E8E8E8] rounded-lg shadow-lg z-20 py-1 fade-in">
                  {[
                    { icon: <Eye size={12} />, label: 'Preview' },
                    { icon: <Edit2 size={12} />, label: 'Rename' },
                    { icon: <Download size={12} />, label: 'Download' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[#595959] hover:bg-[#F5F5F5] transition-colors duration-100"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                  <div className="border-t border-[#F5F5F5] my-0.5" />
                  <button
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[#FF4D4F] hover:bg-[#FFF1F0] transition-colors duration-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Trash2 size={12} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#8C8C8C] mb-2.5">
          <span>{material.dimensions}</span>
          <span className="text-[#D9D9D9]">·</span>
          <span>{material.size}</span>
        </div>

        <div className="flex items-center flex-wrap gap-1 mb-3">
          {material.tags.map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 bg-[#F5F5F5] text-[#595959] text-[11px] rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#8C8C8C]">
          <span>{material.campaigns} campaign{material.campaigns !== 1 ? 's' : ''}</span>
          <span>{material.createdAt}</span>
        </div>
      </div>
    </div>
  );
}

export const Materials: React.FC = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewMaterial, setPreviewMaterial] = useState<Material | null>(null);
  const [uploadModal, setUploadModal] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const filtered = materials.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.tags.some((t) => t.includes(search.toLowerCase()));
    const matchType = typeFilter === 'all' || m.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <PageContainer
      title="Creative Library"
      subtitle={`${materials.length} assets across all campaigns`}
      actions={
        <Button variant="primary" size="md" icon={<Upload size={14} />} onClick={() => setUploadModal(true)}>
          Upload Assets
        </Button>
      }
    >

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Assets', value: materials.length.toString(), icon: <ImageIcon size={16} />, color: '#FF6B2B' },
          { label: 'High Performing', value: materials.filter((m) => m.performance === 'high').toString(), icon: <Film size={16} />, color: '#52C41A' },
          { label: 'In Active Use', value: materials.filter((m) => m.campaigns > 0).length.toString(), icon: <Layout size={16} />, color: '#1677FF' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-[#E8E8E8] p-4 shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.color + '18', color: s.color }}>
              {s.icon}
            </div>
            <div>
              <p className="text-lg font-bold text-[#262626]">{s.value}</p>
              <p className="text-xs text-[#8C8C8C]">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-xl border border-[#E8E8E8] px-4 py-3 shadow-sm flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[180px] max-w-xs">
          <Input
            placeholder="Search assets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            prefixIcon={<Search size={14} />}
            fullWidth
          />
        </div>

        {/* Type Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#F5F5F5] rounded-lg">
          {typeFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
                typeFilter === f.value
                  ? 'bg-white text-[#262626] shadow-sm'
                  : 'text-[#8C8C8C] hover:text-[#262626]',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="default" size="md" icon={<Filter size={14} />}>
            Filters
          </Button>
          <div className="flex items-center border border-[#D9D9D9] rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'w-8 h-8 flex items-center justify-center transition-colors duration-150',
                viewMode === 'grid' ? 'bg-[#FFF2EC] text-[#FF6B2B]' : 'text-[#8C8C8C] hover:bg-[#F5F5F5]',
              )}
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'w-8 h-8 flex items-center justify-center border-l border-[#D9D9D9] transition-colors duration-150',
                viewMode === 'list' ? 'bg-[#FFF2EC] text-[#FF6B2B]' : 'text-[#8C8C8C] hover:bg-[#F5F5F5]',
              )}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E8E8E8] p-16 flex flex-col items-center gap-4">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect width="80" height="80" rx="16" fill="#F5F5F5"/>
            <rect x="16" y="22" width="48" height="36" rx="4" stroke="#D9D9D9" strokeWidth="2"/>
            <circle cx="28" cy="34" r="5" stroke="#D9D9D9" strokeWidth="2"/>
            <path d="M16 46l14-10 10 8 8-6 16 12" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="text-center">
            <p className="text-sm font-medium text-[#595959]">No assets found</p>
            <p className="text-xs text-[#8C8C8C] mt-1">Try adjusting your search or filters</p>
          </div>
          <Button variant="primary" size="sm" icon={<Plus size={13} />} onClick={() => setUploadModal(true)}>
            Upload Assets
          </Button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((m) => (
            <MaterialCard key={m.id} material={m} onPreview={setPreviewMaterial} />
          ))}
          {/* Upload placeholder card */}
          <button
            onClick={() => setUploadModal(true)}
            className="bg-white rounded-xl border-2 border-dashed border-[#D9D9D9] h-full min-h-[280px] flex flex-col items-center justify-center gap-3 hover:border-[#FF6B2B] hover:bg-[#FFF2EC] transition-all duration-150 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] group-hover:bg-[#FFE5D9] flex items-center justify-center transition-colors duration-150">
              <Plus size={20} className="text-[#8C8C8C] group-hover:text-[#FF6B2B]" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-[#8C8C8C] group-hover:text-[#FF6B2B]">Upload New Asset</p>
              <p className="text-xs text-[#BFBFBF] mt-0.5">PNG, JPG, MP4, GIF</p>
            </div>
          </button>
        </div>
      ) : (
        /* List View */
        <Card noPadding>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0F0F0] bg-[#FAFAFA]">
                {['Asset', 'Type', 'Dimensions', 'Size', 'Performance', 'Campaigns', 'Created', ''].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-100 cursor-pointer">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: m.thumbnailColor + '22', color: m.thumbnailColor }}
                      >
                        {typeIcons[m.type]}
                      </div>
                      <span className="font-medium text-[#262626]">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[#595959] capitalize">{m.type}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[#595959]">{m.dimensions}</td>
                  <td className="px-5 py-3.5 text-[#595959]">{m.size}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={m.performance} />
                  </td>
                  <td className="px-5 py-3.5 text-[#595959]">{m.campaigns}</td>
                  <td className="px-5 py-3.5 text-[#595959]">{m.createdAt}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-md text-[#8C8C8C] hover:bg-[#F0F0F0] hover:text-[#262626] transition-colors duration-100">
                        <Eye size={14} />
                      </button>
                      <button className="p-1.5 rounded-md text-[#8C8C8C] hover:bg-[#F0F0F0] hover:text-[#262626] transition-colors duration-100">
                        <Download size={14} />
                      </button>
                      <button className="p-1.5 rounded-md text-[#8C8C8C] hover:bg-[#FFF1F0] hover:text-[#FF4D4F] transition-colors duration-100">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Preview Modal */}
      <Modal
        open={!!previewMaterial}
        onClose={() => setPreviewMaterial(null)}
        title={previewMaterial?.name ?? ''}
        width={600}
        footer={
          <>
            <Button variant="default" onClick={() => setPreviewMaterial(null)}>Close</Button>
            <Button variant="primary" icon={<Download size={14} />}>Download</Button>
          </>
        }
      >
        {previewMaterial && (
          <div>
            <div
              className="h-56 rounded-xl flex items-center justify-center mb-5"
              style={{ backgroundColor: previewMaterial.thumbnailColor + '22' }}
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: previewMaterial.thumbnailColor + '33', color: previewMaterial.thumbnailColor }}
              >
                {previewMaterial.type === 'video' ? <Film size={36} /> : previewMaterial.type === 'banner' ? <Layout size={36} /> : <ImageIcon size={36} />}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Type', value: previewMaterial.type },
                { label: 'Dimensions', value: previewMaterial.dimensions },
                { label: 'File Size', value: previewMaterial.size },
                { label: 'Performance', value: previewMaterial.performance },
                { label: 'Active Campaigns', value: previewMaterial.campaigns.toString() },
                { label: 'Created', value: previewMaterial.createdAt },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-[#8C8C8C] mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium text-[#262626] capitalize">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-xs text-[#8C8C8C] mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {previewMaterial.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-[#F5F5F5] text-[#595959] text-xs rounded-md">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Upload Modal */}
      <Modal
        open={uploadModal}
        onClose={() => setUploadModal(false)}
        title="Upload Assets"
        footer={
          <>
            <Button variant="default" onClick={() => setUploadModal(false)}>Cancel</Button>
            <Button variant="primary" icon={<Upload size={14} />}>Upload Files</Button>
          </>
        }
      >
        <div
          className={cn(
            'border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-3 transition-all duration-150',
            dragOver ? 'border-[#FF6B2B] bg-[#FFF2EC]' : 'border-[#D9D9D9] hover:border-[#FF8044]',
          )}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: dragOver ? '#FFE5D9' : '#F5F5F5' }}
          >
            <Upload size={24} style={{ color: dragOver ? 'var(--color-primary)' : '#8C8C8C' }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-[#262626]">Drag & drop files here</p>
            <p className="text-xs text-[#8C8C8C] mt-1">or click to browse your computer</p>
          </div>
          <Button variant="default" size="sm">Browse Files</Button>
          <p className="text-[11px] text-[#BFBFBF]">PNG, JPG, GIF, MP4, WebM · Max 50MB per file</p>
        </div>
      </Modal>
    </PageContainer>
  );
};
