import React, { useState, useMemo } from 'react';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
// import FilterBar from './components/FilterBar';
// import BulkActionBar from './components/BulkActionBar';
// import DeleteConfirmModal from './components/DeleteConfirmModal';

/* You can create these similar to Product ones */
// import CategoryTableRow from './components/CategoryTableRow';
// import CategoryCard from './components/CategoryCard';
// import CategoryFormPanel from './components/CategoryFormPanel';
import CategoryTable from './components/CategoryTable';
import FilterBar from 'pages/product-master/components/FilterBar';

const CategoryMaster = () => {
    const [categories, setCategories] = useState([
        {
            id: 1,
            name: 'Wall Tiles',
            code: 'CAT-WALL',
            description: 'Tiles used for wall applications',
            totalProducts: 24,
            isActive: true,
            createdAt: '2024-10-01'
        },
        {
            id: 2,
            name: 'Floor Tiles',
            code: 'CAT-FLOOR',
            description: 'Heavy-duty floor tiles',
            totalProducts: 18,
            isActive: true,
            createdAt: '2024-09-15'
        },
        {
            id: 3,
            name: 'Marble',
            code: 'CAT-MARBLE',
            description: 'Premium marble slabs and tiles',
            totalProducts: 9,
            isActive: true,
            createdAt: '2024-08-10'
        },
        {
            id: 4,
            name: 'Granite',
            code: 'CAT-GRANITE',
            description: 'Granite tiles & slabs',
            totalProducts: 6,
            isActive: false,
            createdAt: '2024-07-05'
        }
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [viewMode, setViewMode] = useState('table');
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

    /* ================= FILTER + SORT ================= */
    const filteredCategories = useMemo(() => {
        let data = [...categories];

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            data = data.filter(
                c =>
                    c.name.toLowerCase().includes(q) ||
                    c.code.toLowerCase().includes(q)
            );
        }

        data.sort((a, b) => {
            let aVal = a[sortConfig.key];
            let bVal = b[sortConfig.key];

            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        return data;
    }, [categories, searchQuery, sortConfig]);

    const handleSort = key => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    /* ================= ACTIONS ================= */
    const handleSelect = (id, checked) => {
        setSelectedCategories(prev =>
            checked ? [...prev, id] : prev.filter(cid => cid !== id)
        );
    };

    const handleSelectAll = checked => {
        setSelectedCategories(checked ? filteredCategories.map(c => c.id) : []);
    };

    const handleAddCategory = () => {
        setEditingCategory(null);
        setIsFormOpen(true);
    };

    const handleEditCategory = category => {
        setEditingCategory(category);
        setIsFormOpen(true);
    };

    const handleDeleteCategory = category => {
        setDeleteTarget([category.id]);
        setIsDeleteModalOpen(true);
    };

    const handleBulkDelete = () => {
        setDeleteTarget(selectedCategories);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        setCategories(prev => prev.filter(c => !deleteTarget.includes(c.id)));
        setSelectedCategories([]);
        setDeleteTarget(null);
        setIsDeleteModalOpen(false);
    };

    const handleSaveCategory = data => {
        if (editingCategory) {
            setCategories(prev =>
                prev.map(c => (c.id === editingCategory.id ? { ...c, ...data } : c))
            );
        } else {
            setCategories(prev => [...prev, { ...data, id: Date.now() }]);
        }
        setIsFormOpen(false);
        setEditingCategory(null);
    };

    /* ================= STATS ================= */
    const activeCount = categories.filter(c => c.isActive).length;
    const inactiveCount = categories.length - activeCount;
    const totalProducts = categories.reduce((sum, c) => sum + c.totalProducts, 0);

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <div className="px-4 md:px-6 lg:px-8 py-6">
                    <BreadcrumbTrail />

                    {/* HEADER */}
                    <div className="flex flex-col lg:flex-row justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-heading font-semibold">
                                Category Master
                            </h1>
                            <p className="text-muted-foreground">
                                Manage product categories and structure your inventory
                            </p>
                        </div>

                        <Button
                            iconName="Plus"
                            onClick={handleAddCategory}
                        >
                            Add Category
                        </Button>
                    </div>

                    {/* STATS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <StatCard label="Total Categories" value={categories.length} icon="Layers" />
                        <StatCard label="Active" value={activeCount} icon="CheckCircle" color="success" />
                        <StatCard label="Inactive" value={inactiveCount} icon="XCircle" color="error" />
                        <StatCard label="Total Products" value={totalProducts} icon="Package" />
                    </div>

                    {/* SEARCH */}
                    <FilterBar
                        searchQuery={searchQuery}
                        onSearch={setSearchQuery}
                    />

                    {/* LIST */}
                    <div className="bg-card border border-border rounded-lg mt-6">
                        <div className="flex justify-between p-4 border-b">
                            <h2 className="font-semibold">
                                Categories ({filteredCategories.length})
                            </h2>

                            <div className="flex gap-2">
                                <ViewToggle view={viewMode} setView={setViewMode} />
                            </div>
                        </div>

                        {viewMode === 'table' ? (
                            //   <table className="w-full">
                            //     <thead className="bg-muted/50">
                            //       <tr>
                            //         <th className="px-4 py-3">
                            //           <input
                            //             type="checkbox"
                            //             checked={
                            //               selectedCategories.length === filteredCategories.length &&
                            //               filteredCategories.length > 0
                            //             }
                            //             onChange={e => handleSelectAll(e.target.checked)}
                            //           />
                            //         </th>
                            //         <SortableHeader label="Category" onClick={() => handleSort('name')} />
                            //         <SortableHeader label="Code" onClick={() => handleSort('code')} />
                            //         <SortableHeader label="Products" onClick={() => handleSort('totalProducts')} />
                            //         <th>Status</th>
                            //         <th>Actions</th>
                            //       </tr>
                            //     </thead>
                            //     <tbody>
                            //       {filteredCategories.map(cat => (
                            //         <CategoryTableRow
                            //           key={cat.id}
                            //           category={cat}
                            //           isSelected={selectedCategories.includes(cat.id)}
                            //           onSelect={handleSelect}
                            //           onEdit={handleEditCategory}
                            //           onDelete={handleDeleteCategory}
                            //         />
                            //       ))}
                            //     </tbody>
                            //   </table>
                            <CategoryTable
                                categories={filteredCategories}
                                onEdit={handleEditCategory}
                                onDelete={handleDeleteCategory}
                            />

                        ) : (
                            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {filteredCategories.map(cat => (
                                    // <CategoryCard
                                    //     key={cat.id}
                                    //     category={cat}
                                    //     isSelected={selectedCategories.includes(cat.id)}
                                    //     onSelect={handleSelect}
                                    //     onEdit={handleEditCategory}
                                    //     onDelete={handleDeleteCategory}
                                    // />
                                    <h1>Category Card Placeholder</h1>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
            {/* 
      <CategoryFormPanel
        isOpen={isFormOpen}
        category={editingCategory}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveCategory}
      />

      <BulkActionBar
        selectedCount={selectedCategories.length}
        onDelete={handleBulkDelete}
        onClearSelection={() => setSelectedCategories([])}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        productCount={deleteTarget?.length || 0}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      /> */}

            <QuickActionButton />
        </div>
    );
};

/* ================= SMALL HELPERS ================= */

const StatCard = ({ label, value, icon, color = 'primary' }) => (
    <div className="bg-card border rounded-lg p-4">
        <div className="flex justify-between mb-2">
            <span className="text-muted-foreground text-sm">{label}</span>
            <Icon name={icon} size={20} className={`text-${color}`} />
        </div>
        <div className={`text-2xl font-semibold text-${color}`}>
            {value}
        </div>
    </div>
);

const SortableHeader = ({ label, onClick }) => (
    <th className="px-4 py-3 text-left">
        <button onClick={onClick} className="flex items-center gap-1">
            {label}
            <Icon name="ArrowUpDown" size={14} />
        </button>
    </th>
);

const ViewToggle = ({ view, setView }) => (
    <>
        <button onClick={() => setView('table')} className={view === 'table' ? 'bg-primary text-white p-2 rounded' : 'p-2'}>
            <Icon name="List" size={18} />
        </button>
        <button onClick={() => setView('grid')} className={view === 'grid' ? 'bg-primary text-white p-2 rounded' : 'p-2'}>
            <Icon name="Grid3x3" size={18} />
        </button>
    </>
);

export default CategoryMaster;
