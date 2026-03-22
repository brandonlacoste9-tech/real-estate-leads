import { useState, useMemo } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import {
  Search,
  Download,
  Eye,
  Phone,
  Archive,
  Trash2,
  Plus,
  Filter,
  MapPin,
  DollarSign,
  Home,
  BarChart3,
  User,
} from 'lucide-react';
import { toast } from 'sonner';

type StatusFilter = 'all' | 'new' | 'viewed' | 'contacted' | 'converted' | 'archived';

export default function Dashboard() {
  const { t, language } = useTranslation();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'price'>('recent');

  const { data: leads, isLoading, refetch } = trpc.leads.list.useQuery(
    {
      status: statusFilter === 'all' ? undefined : (statusFilter as any),
      limit: 100,
      offset: 0,
    },
    { enabled: !!user }
  );

  const updateStatusMutation = trpc.leads.updateStatus.useMutation({
    onSuccess: () => {
      toast.success(t('common.success'));
      refetch();
    },
    onError: () => {
      toast.error(t('common.error'));
    },
  });

  const deleteMutation = trpc.leads.delete.useMutation({
    onSuccess: () => {
      toast.success(t('common.success'));
      refetch();
    },
    onError: () => {
      toast.error(t('common.error'));
    },
  });

  // Filter and search leads
  const filteredLeads = useMemo(() => {
    if (!leads) return [];

    let filtered = leads;

    // Search by address or city
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (lead) =>
          lead.property?.address?.toLowerCase().includes(query) ||
          lead.property?.city?.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'price') {
      filtered = [...filtered].sort((a, b) => {
        const priceA = a.property?.price || 0;
        const priceB = b.property?.price || 0;
        return priceB - priceA;
      });
    }

    return filtered;
  }, [leads, searchQuery, sortBy]);

  // Export to CSV
  const handleExportCSV = () => {
    if (!filteredLeads || filteredLeads.length === 0) {
      toast.error(language === 'en' ? 'No leads to export' : 'Aucun lead à exporter');
      return;
    }

    const headers = [
      'Address',
      'City',
      'Province',
      'Price',
      'Bedrooms',
      'Bathrooms',
      'Type',
      'Status',
      'Match Score',
      'Created Date',
    ];

    const rows = filteredLeads.map((lead) => [
      lead.property?.address || '',
      lead.property?.city || '',
      lead.property?.province || '',
      lead.property?.price || '',
      lead.property?.bedrooms || '',
      lead.property?.bathrooms || '',
      lead.property?.propertyType || '',
      lead.status || '',
      lead.matchScore || '',
      new Date(lead.createdAt).toLocaleDateString(),
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) =>
        row
          .map((cell) => `"${cell}"`)
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success(language === 'en' ? 'CSV exported' : 'CSV exporté');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'viewed':
        return 'bg-purple-100 text-purple-800';
      case 'contacted':
        return 'bg-yellow-100 text-yellow-800';
      case 'converted':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      new: 'dashboard.new',
      viewed: 'dashboard.viewed',
      contacted: 'dashboard.contacted',
      converted: 'dashboard.converted',
      archived: 'dashboard.archived',
    };
    return t(statusMap[status] as any);
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t('dashboard.title')}</h1>
            <p className="text-sm text-slate-600">
              {filteredLeads?.length || 0} {language === 'en' ? 'leads' : 'leads'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => navigate('/wizard')}
              className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {language === 'en' ? 'New Search' : 'Nouvelle recherche'}
            </Button>
            <Button
              onClick={() => navigate('/analytics')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              {language === 'en' ? 'Analytics' : 'Analytique'}
            </Button>
            <Button
              onClick={() => navigate('/profile')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              {language === 'en' ? 'Profile' : 'Profil'}
            </Button>
            <Button
              onClick={handleExportCSV}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {t('dashboard.export')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-6 space-y-4">
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <Input
                placeholder={t('dashboard.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Status and Sort Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="w-4 h-4 text-slate-600" />
            {(['all', 'new', 'viewed', 'contacted', 'converted', 'archived'] as const).map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    statusFilter === status
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {status === 'all' ? t('dashboard.filters') : getStatusLabel(status)}
                </button>
              )
            )}

            <div className="ml-auto flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1 rounded border border-slate-300 text-sm"
              >
                <option value="recent">
                  {language === 'en' ? 'Most Recent' : 'Plus récent'}
                </option>
                <option value="price">
                  {language === 'en' ? 'Highest Price' : 'Prix le plus élevé'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Leads List */}
        {filteredLeads && filteredLeads.length > 0 ? (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <Card key={lead.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  {/* Lead Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 truncate">
                        {lead.property?.address}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status || '')}`}>
                        {getStatusLabel(lead.status || 'new')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4" />
                        <span>
                          {lead.property?.city}, {lead.property?.province}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-600">
                        <DollarSign className="w-4 h-4" />
                        <span>
                          ${lead.property?.price?.toLocaleString() || 'N/A'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-600">
                        <Home className="w-4 h-4" />
                        <span>
                          {lead.property?.bedrooms || 'N/A'} {language === 'en' ? 'bed' : 'ch'} •{' '}
                          {lead.property?.bathrooms || 'N/A'} {language === 'en' ? 'bath' : 'sdb'}
                        </span>
                      </div>

                      {lead.matchScore && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <span className="text-xs font-medium">
                            {language === 'en' ? 'Match:' : 'Correspondance:'} {lead.matchScore}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() =>
                        updateStatusMutation.mutate({
                          leadId: lead.id,
                          status: 'viewed',
                        })
                      }
                      className="p-2 hover:bg-slate-100 rounded transition-colors"
                      title={t('dashboard.view')}
                    >
                      <Eye className="w-4 h-4 text-slate-600" />
                    </button>

                    <button
                      onClick={() =>
                        updateStatusMutation.mutate({
                          leadId: lead.id,
                          status: 'contacted',
                        })
                      }
                      className="p-2 hover:bg-slate-100 rounded transition-colors"
                      title={t('dashboard.markContacted')}
                    >
                      <Phone className="w-4 h-4 text-slate-600" />
                    </button>

                    <button
                      onClick={() =>
                        updateStatusMutation.mutate({
                          leadId: lead.id,
                          status: 'archived',
                        })
                      }
                      className="p-2 hover:bg-slate-100 rounded transition-colors"
                      title={t('dashboard.archive')}
                    >
                      <Archive className="w-4 h-4 text-slate-600" />
                    </button>

                    <button
                      onClick={() => deleteMutation.mutate({ leadId: lead.id })}
                      className="p-2 hover:bg-red-50 rounded transition-colors"
                      title={t('common.delete')}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-slate-600 text-lg">{t('dashboard.noLeads')}</p>
            <Button
              onClick={() => navigate('/wizard')}
              className="mt-4 bg-blue-600 hover:bg-blue-700"
            >
              {language === 'en' ? 'Create First Search' : 'Créer la première recherche'}
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
