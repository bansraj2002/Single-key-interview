// Sample seed data to ensure it runs immediately with standard values
const defaultRequests = [
    {
        id: 'REQ-1001',
        employeeName: 'Rajesh Kumar',
        category: 'Hardware',
        itemName: 'Mechanical Keyboard',
        estimatedCost: 2500,
        urgency: 'Medium',
        justification: 'Current membrane keyboard has sticking keys, causing typing errors and fatigue.',
        status: 'Approved'
    },
    {
        id: 'REQ-1002',
        employeeName: 'Sarah D\'Souza',
        category: 'Furniture',
        itemName: 'Ergonomic Office Chair',
        estimatedCost: 4500,
        urgency: 'High',
        justification: 'Suffering from chronic back pain. Ergonomic support needed for long working hours.',
        status: 'Pending'
    },
    {
        id: 'REQ-1003',
        employeeName: 'Amit Verma',
        category: 'Software',
        itemName: 'Adobe Photoshop Subscription (Monthly)',
        estimatedCost: 2000,
        urgency: 'Medium',
        justification: 'Required for client social media banner designs starting next month.',
        status: 'Completed'
    },
    {
        id: 'REQ-1004',
        employeeName: 'Neha Sharma',
        category: 'Accessories',
        itemName: 'Noise Cancelling Headphones',
        estimatedCost: 1200,
        urgency: 'Low',
        justification: 'Required for attending zoom calls in the open office layout environment.',
        status: 'Rejected'
    }
];

let requests = [];

// App Initialization
window.addEventListener('DOMContentLoaded', () => {
    initApp();
    
    // Set dynamic header date
    const dateOptions = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    document.getElementById('current-time').textContent = new Date().toLocaleDateString('en-US', dateOptions);
});

function initApp() {
    // Load from localStorage or use defaults
    const saved = localStorage.getItem('equipment_requests');
    if (saved) {
        requests = JSON.parse(saved);
    } else {
        requests = JSON.parse(JSON.stringify(defaultRequests));
        saveToLocalStorage();
    }

    // Hook Event Listeners
    document.getElementById('requestForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('resetLocalBtn').addEventListener('click', restoreDefaults);
    document.getElementById('searchInput').addEventListener('input', renderTable);
    document.getElementById('filterStatus').addEventListener('change', renderTable);
    document.getElementById('filterCategory').addEventListener('change', renderTable);

    // Initial Render
    updateStatsAndCharts();
    renderTable();
}

// Save data to localStorage
function saveToLocalStorage() {
    localStorage.setItem('equipment_requests', JSON.stringify(requests));
}

// Restore defaults
function restoreDefaults() {
    if (confirm('Are you sure you want to restore the default sample requests? This will overwrite current entries.')) {
        requests = JSON.parse(JSON.stringify(defaultRequests));
        saveToLocalStorage();
        updateStatsAndCharts();
        renderTable();
        showToast('Successfully restored default requests!', 'var(--status-approved)');
    }
}

// Form Validation & Handling
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get inputs
    const employeeName = document.getElementById('employeeName').value.trim();
    const category = document.getElementById('category').value;
    const itemName = document.getElementById('itemName').value.trim();
    const estimatedCost = parseFloat(document.getElementById('estimatedCost').value);
    const urgency = document.getElementById('urgency').value;
    const justification = document.getElementById('justification').value.trim();

    let isValid = true;

    // Validate employeeName
    if (employeeName.length < 2) {
        setInputState('employeeName', 'err-employee', false);
        isValid = false;
    } else {
        setInputState('employeeName', 'err-employee', true);
    }

    // Validate category
    if (!category) {
        setInputState('category', 'err-category', false);
        isValid = false;
    } else {
        setInputState('category', 'err-category', true);
    }

    // Validate itemName
    if (itemName.length === 0) {
        setInputState('itemName', 'err-itemName', false);
        isValid = false;
    } else {
        setInputState('itemName', 'err-itemName', true);
    }

    // Validate cost
    if (isNaN(estimatedCost) || estimatedCost <= 0) {
        setInputState('estimatedCost', 'err-cost', false);
        isValid = false;
    } else {
        setInputState('estimatedCost', 'err-cost', true);
    }

    // Validate justification
    if (justification.length < 10) {
        setInputState('justification', 'err-justification', false);
        isValid = false;
    } else {
        setInputState('justification', 'err-justification', true);
    }

    if (!isValid) return;

    // Generate Request Object
    const newRequest = {
        id: 'REQ-' + (1000 + requests.length + 1 + Math.floor(Math.random() * 100)),
        employeeName,
        category,
        itemName,
        estimatedCost,
        urgency,
        justification,
        status: 'Pending'
    };

    // Add request
    requests.unshift(newRequest);
    saveToLocalStorage();

    // Reset form
    document.getElementById('requestForm').reset();
    clearValidationStates();

    // Refresh UI
    updateStatsAndCharts();
    renderTable();
    showToast('Request submitted successfully!', 'var(--status-approved)');
}

// Visual Validation Helper
function setInputState(id, errId, isValid) {
    const input = document.getElementById(id);
    const errMsg = document.getElementById(errId);
    if (isValid) {
        input.classList.remove('is-invalid');
        errMsg.style.display = 'none';
    } else {
        input.classList.add('is-invalid');
        errMsg.style.display = 'block';
    }
}

function clearValidationStates() {
    const inputs = ['employeeName', 'category', 'itemName', 'estimatedCost', 'justification'];
    inputs.forEach(id => document.getElementById(id).classList.remove('is-invalid'));
    
    const errs = ['err-employee', 'err-category', 'err-itemName', 'err-cost', 'err-justification'];
    errs.forEach(id => document.getElementById(id).style.display = 'none');
}

// Stats & Custom CSS Chart calculations
function updateStatsAndCharts() {
    const total = requests.length;
    const pending = requests.filter(r => r.status === 'Pending').length;
    
    // Total Approved/Completed Budget Spend
    const approvedCost = requests
        .filter(r => r.status === 'Approved' || r.status === 'Completed')
        .reduce((sum, r) => sum + r.estimatedCost, 0);

    const completed = requests.filter(r => r.status === 'Completed').length;

    // Render text
    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-pending').textContent = pending;
    document.getElementById('stat-approved').textContent = '₹' + approvedCost.toLocaleString('en-IN');
    document.getElementById('stat-completed').textContent = completed;

    // Render category chart
    const categorySums = { Hardware: 0, Software: 0, Furniture: 0, Accessories: 0 };
    requests.forEach(r => {
        if (r.status === 'Approved' || r.status === 'Completed') {
            if (categorySums[r.category] !== undefined) {
                categorySums[r.category] += r.estimatedCost;
            }
        }
    });

    // Find max spend to set relative bar widths
    const maxSpend = Math.max(...Object.values(categorySums), 1);

    for (const cat in categorySums) {
        const sum = categorySums[cat];
        const percentage = (sum / maxSpend) * 100;
        
        const bar = document.getElementById('bar-' + cat.toLowerCase());
        const val = document.getElementById('val-' + cat.toLowerCase());
        
        if (bar && val) {
            bar.style.width = percentage + '%';
            val.textContent = '₹' + sum.toLocaleString('en-IN');
        }
    }
}

// Render Table list
function renderTable() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const filterStatus = document.getElementById('filterStatus').value;
    const filterCategory = document.getElementById('filterCategory').value;

    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    const filtered = requests.filter(r => {
        const matchesSearch = 
            r.employeeName.toLowerCase().includes(search) ||
            r.itemName.toLowerCase().includes(search) ||
            r.justification.toLowerCase().includes(search) ||
            r.id.toLowerCase().includes(search);
        
        const matchesStatus = filterStatus === 'ALL' || r.status === filterStatus;
        const matchesCategory = filterCategory === 'ALL' || r.category === filterCategory;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    // Update items count
    document.getElementById('requestsCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;

    if (filtered.length === 0) {
        document.getElementById('tableEmptyState').style.display = 'block';
        document.getElementById('requestsTable').style.display = 'none';
        return;
    }

    document.getElementById('tableEmptyState').style.display = 'none';
    document.getElementById('requestsTable').style.display = 'table';

    filtered.forEach(r => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.addEventListener('click', () => openModal(r));

        // Badges/Classes mapping
        const badgeClass = `badge-${r.status.toLowerCase()}`;
        
        // Urgency dot mapping
        const urgencyClass = r.urgency.toLowerCase();

        // Actions Column HTML
        let actionsHtml = `<div class="actions-group" onclick="event.stopPropagation()">`;
        if (r.status === 'Pending') {
            actionsHtml += `
                <button class="btn-action approve" title="Approve Request" onclick="changeStatus('${r.id}', 'Approved')">✓</button>
                <button class="btn-action reject" title="Reject Request" onclick="changeStatus('${r.id}', 'Rejected')">✕</button>
            `;
        } else if (r.status === 'Approved') {
            actionsHtml += `
                <button class="btn-action complete" title="Mark Fulfilled/Completed" onclick="changeStatus('${r.id}', 'Completed')">📦</button>
            `;
        }
        actionsHtml += `
            <button class="btn-action delete" title="Delete Request" onclick="deleteRequest('${r.id}')">🗑️</button>
        </div>`;

        tr.innerHTML = `
            <td style="font-weight: 500;">${escapeHtml(r.employeeName)}</td>
            <td style="color: var(--text-muted);">${escapeHtml(r.category)}</td>
            <td style="font-weight: 500; color: #f3f4f6;">${escapeHtml(r.itemName)}</td>
            <td style="font-family: 'JetBrains Mono', monospace; font-weight: 500;">₹${r.estimatedCost.toLocaleString('en-IN')}</td>
            <td>
                <span class="urgency-indicator">
                    <span class="urgency-dot ${urgencyClass}"></span>
                    ${escapeHtml(r.urgency)}
                </span>
            </td>
            <td>
                <span class="badge ${badgeClass}">${r.status}</span>
            </td>
            <td style="text-align: center;">${actionsHtml}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Actions
function changeStatus(id, newStatus) {
    const req = requests.find(r => r.id === id);
    if (req) {
        req.status = newStatus;
        saveToLocalStorage();
        updateStatsAndCharts();
        renderTable();
        
        const color = newStatus === 'Approved' ? 'var(--status-approved)' : 
                      newStatus === 'Rejected' ? 'var(--status-rejected)' : 'var(--status-completed)';
        showToast(`Request ${id} status updated to: ${newStatus}`, color);
    }
}

function deleteRequest(id) {
    if (confirm(`Are you sure you want to delete the request ${id}?`)) {
        requests = requests.filter(r => r.id !== id);
        saveToLocalStorage();
        updateStatsAndCharts();
        renderTable();
        showToast(`Request ${id} deleted.`, 'var(--status-rejected)');
    }
}

// Toast Messages
function showToast(message, color) {
    const toast = document.getElementById('toast');
    const msgSpan = document.getElementById('toast-message');
    
    toast.style.borderLeftColor = color || 'var(--status-approved)';
    msgSpan.textContent = message;
    
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Modal Handlers
function openModal(req) {
    document.getElementById('modal-employee').textContent = req.employeeName;
    document.getElementById('modal-category').textContent = req.category;
    document.getElementById('modal-cost').textContent = '₹' + req.estimatedCost.toLocaleString('en-IN');
    document.getElementById('modal-itemName').textContent = req.itemName;
    document.getElementById('modal-urgency').textContent = req.urgency;
    document.getElementById('modal-justification').textContent = req.justification;
    
    const statusVal = document.getElementById('modal-status');
    statusVal.innerHTML = `<span class="badge badge-${req.status.toLowerCase()}">${req.status}</span>`;

    document.getElementById('detailModalOverlay').classList.add('open');
}

function closeModal(event) {
    document.getElementById('detailModalOverlay').classList.remove('open');
}

// Helper to prevent XSS
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Expose event handler functions globally to ensure inline HTML onclick triggers work correctly
window.changeStatus = changeStatus;
window.deleteRequest = deleteRequest;
window.closeModal = closeModal;
