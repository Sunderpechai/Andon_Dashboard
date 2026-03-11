const INITIAL_MACHINES = [
  // Forging Shop (6 Rows) - With Various Status
  { id: 'ibh-1', name: 'IBH 550KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Running', product: 'SHAFT', customer: 'TOYOTA', rowNumber: 1 },
  { id: 'press-1', name: '2500T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Running', product: 'CRANK', customer: 'HYUNDAI', rowNumber: 1 },
  { id: 'trimming-1', name: 'Trimming 400 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'Running', product: 'AXLE', customer: 'TATA', rowNumber: 1 },
  
  { id: 'ibh-2', name: 'IBH 400KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Running', product: 'HUB', customer: 'MAHINDRA', rowNumber: 2 },
  { id: 'press-2', name: '1600T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Tool Repair', product: 'FLANGE', customer: 'MARUTI', rowNumber: 2 },
  { id: 'trimming-2', name: 'Trimming 400 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'Running', product: 'GEAR BOX', customer: 'FORD', rowNumber: 2 },
  
  { id: 'ibh-3', name: 'IBH 350KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Breakdown', product: 'SHAFT', customer: 'TATA', rowNumber: 3 },
  { id: 'press-3', name: '1600T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Running', product: 'CRANK', customer: 'HYUNDAI', rowNumber: 3 },
  { id: 'trimming-3', name: 'Trimming 315 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'DTR', product: 'AXLE', customer: 'MARUTI', rowNumber: 3 },
  
  { id: 'ibh-4', name: 'IBH 250KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Running', product: 'HUB', customer: 'TOYOTA', rowNumber: 4 },
  { id: 'press-4', name: '1000T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Running', product: 'FLANGE', customer: 'MAHINDRA', rowNumber: 4 },
  { id: 'trimming-4', name: 'Trimming 315 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'Running', product: 'GEAR BOX', customer: 'FORD', rowNumber: 4 },
  
  { id: 'ibh-5', name: 'IBH 250KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Running', product: 'SHAFT', customer: 'TATA', rowNumber: 5 },
  { id: 'press-5', name: '1000T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Breakdown', product: 'CRANK', customer: 'HYUNDAI', rowNumber: 5 },
  { id: 'trimming-5', name: 'Trimming 315 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'Running', product: 'AXLE', customer: 'MARUTI', rowNumber: 5 },
  
  { id: 'ibh-6', name: 'IBH 250KW', departmentId: 'dept-forging', subType: 'IBH', status: 'Running', product: 'HUB', customer: 'TOYOTA', rowNumber: 6 },
  { id: 'press-6', name: '1000T Press', departmentId: 'dept-forging', subType: 'Press', status: 'Running', product: 'FLANGE', customer: 'MAHINDRA', rowNumber: 6 },
  { id: 'trimming-6', name: 'Trimming 315 TON', departmentId: 'dept-forging', subType: 'Trimming', status: 'Tool Repair', product: 'GEAR BOX', customer: 'FORD', rowNumber: 6 },
  
  // Raw Material Shop - With Various Status
  { id: 'raw-1', name: 'Shearing Machine 250 T', departmentId: 'dept-raw', status: 'Running', product: 'SHAFT', customer: 'TATA' },
  { id: 'raw-2', name: 'Shearing Machine 250 T', departmentId: 'dept-raw', status: 'Tool Repair', product: 'AXLE', customer: 'MARUTI' },
  { id: 'raw-3', name: 'Shearing Machine 250 T', departmentId: 'dept-raw', status: 'Breakdown', product: 'HUB', customer: 'HYUNDAI' },
  { id: 'raw-4', name: 'Circular Sawing 80 D', departmentId: 'dept-raw', status: 'DTR', product: 'FLANGE', customer: 'MAHINDRA' },
  
  // HT & Finishing - With Various Status
  { id: 'ht-1', name: 'Heat Treatment', departmentId: 'dept-ht', subType: 'HT', status: 'Running', product: 'SHAFT', customer: 'TOYOTA' },
  { id: 'ht-2', name: 'Heat Treatment', departmentId: 'dept-ht', subType: 'HT', status: 'Running', product: 'CRANK', customer: 'FORD' },
  { id: 'sb-1', name: 'Shot Blasting (DISA)', departmentId: 'dept-ht', subType: 'SB', status: 'Running', product: 'GEAR BOX', customer: 'TATA' },
  { id: 'sb-2', name: 'Shot Blasting', departmentId: 'dept-ht', subType: 'SB', status: 'Tool Repair', product: 'AXLE', customer: 'HYUNDAI' },
  { id: 'mpi-1', name: 'MPI Machine', departmentId: 'dept-ht', subType: 'MPI', status: 'Running', product: 'HUB', customer: 'MARUTI' },
  { id: 'mpi-2', name: 'MPI Machine', departmentId: 'dept-ht', subType: 'MPI', status: 'Breakdown', product: 'FLANGE', customer: 'TOYOTA' },
  { id: 'mpi-3', name: 'MPI Machine', departmentId: 'dept-ht', subType: 'MPI', status: 'Running', product: 'CRANK', customer: 'MAHINDRA' },
  { id: 'mpi-4', name: 'MPI Machine', departmentId: 'dept-ht', subType: 'MPI', status: 'DTR', product: 'SHAFT', customer: 'TATA' },
];

// Color mapping for console output
const STATUS_COLORS = {
  'Running': '%cRunning',
  'Tool Repair': '%cTool Repair',
  'Breakdown': '%cBreakdown',
  'DTR': '%cDTR'
};

const CONSOLE_STYLES = {
  'Running': 'color: #FFFFFF; background-color: #00C853; font-weight: bold; padding: 2px 8px;',
  'Tool Repair': 'color: #000000; background-color: #FFD600; font-weight: bold; padding: 2px 8px;',
  'Breakdown': 'color: #FFFFFF; background-color: #FF2D2D; font-weight: bold; padding: 2px 8px;',
  'DTR': 'color: #FFFFFF; background-color: #FF8C42; font-weight: bold; padding: 2px 8px;'
};

let machines = JSON.parse(JSON.stringify(INITIAL_MACHINES));
let selectedMachine = null;

// Display all machines with color-coded console output
function displayMachinesWithColors() {
  console.clear();
  console.log('%c==== ANDON DASHBOARD - MACHINE STATUS ====', 'color: #FFD54F; font-size: 18px; font-weight: bold;');
  console.log('%c' + new Date().toLocaleString(), 'color: #BDBDBD; font-style: italic;');
  console.log('');

  // Group by department
  const departments = {
    'dept-forging': '🏭 FORGING SHOP - PRESS OPERATIONS',
    'dept-raw': '⚙️ RAW MATERIAL SHOP - CUTTING OPERATIONS',
    'dept-ht': '🔥 HEAT TREATMENT & FINISHING'
  };

  Object.keys(departments).forEach(deptId => {
    const deptMachines = machines.filter(m => m.departmentId === deptId);
    if (deptMachines.length === 0) return;

    console.log('%c' + departments[deptId], 'color: #6B2F12; font-size: 14px; font-weight: bold; background-color: #FFD54F; padding: 8px;');
    
    deptMachines.forEach(machine => {
      const statusStyle = CONSOLE_STYLES[machine.status];
      const statusText = STATUS_COLORS[machine.status];
      console.log(
        `%c${machine.name}%c - Product: ${machine.product} - Customer: ${machine.customer} - %c${statusText}%c`,
        'color: #FFFFFF; font-weight: bold;',
        'color: #BDBDBD;',
        statusStyle,
        'color: #FFFFFF;'
      );
    });
    console.log('');
  });

  // Summary statistics
  const statuses = {};
  machines.forEach(m => {
    statuses[m.status] = (statuses[m.status] || 0) + 1;
  });

  console.log('%c📊 STATUS SUMMARY', 'color: #FFD54F; font-size: 14px; font-weight: bold;');
  Object.keys(statuses).forEach(status => {
    const style = CONSOLE_STYLES[status];
    console.log(
      `%c${status}%c: ${statuses[status]} machines`,
      style,
      'color: #FFFFFF;'
    );
  });
  console.log('');
}

// Clock functionality
function updateClock() {
  const now = new Date();
  document.getElementById('current-date').textContent = now.toLocaleDateString();
  document.getElementById('current-time').textContent = now.toLocaleTimeString('en-GB');
}

// Create machine card HTML
function createMachineCard(machine) {
  return `
    <div class="machine-card" data-id="${machine.id}">
      <div class="machine-card-header">
        <h3 class="machine-card-title">${machine.name}</h3>
        <div class="machine-card-status">
          <div class="status-dot ${machine.status.toLowerCase().replace(' ', '-')}"></div>
          <span class="status-text ${machine.status.toLowerCase().replace(' ', '-')}">${machine.status}</span>
        </div>
      </div>
      <div class="machine-card-body">
        <div class="machine-info-row">
          <span class="machine-info-label">Product:</span>
          <span class="machine-info-value">${machine.product}</span>
        </div>
        <div class="machine-info-row">
          <span class="machine-info-label">Customer:</span>
          <span class="machine-info-value">${machine.customer}</span>
        </div>
      </div>
    </div>
  `;
}

// Render forging shop rows
function renderForgingRows() {
  const container = document.getElementById('forging-rows');
  let html = '';
  
  for (let rowNum = 1; rowNum <= 6; rowNum++) {
    const row = machines.filter(m => m.departmentId === 'dept-forging' && m.rowNumber === rowNum);
    const ibh = row.find(m => m.subType === 'IBH');
    const press = row.find(m => m.subType === 'Press');
    const trimming = row.find(m => m.subType === 'Trimming');
    
    html += `<div class="forging-row">`;
    html += `<div class="forging-card-slot slot-ibh">${ibh ? createMachineCard(ibh) : ''}</div>`;
    // Desktop line number (hidden on mobile)
    html += `<div class="forging-card-slot slot-line desktop-line"><div class="line-number-desktop">${rowNum}</div></div>`;
    // Mobile line number (hidden on desktop)
    html += `<div class="mobile-line"><div class="line-number-mobile">LINE ${rowNum}</div></div>`;
    html += `<div class="forging-card-slot slot-press">${press ? createMachineCard(press) : ''}</div>`;
    html += `<div class="forging-card-slot slot-trimming">${trimming ? createMachineCard(trimming) : ''}</div>`;
    html += `</div>`;
  }
  
  container.innerHTML = html;
  
  // Add click handlers
  container.querySelectorAll('.machine-card').forEach(card => {
    card.addEventListener('click', () => {
      const machine = machines.find(m => m.id === card.dataset.id);
      openDialog(machine);
    });
  });
}

// Render raw material shop
function renderRawShop() {
  const container = document.getElementById('raw-grid');
  const rawMachines = machines.filter(m => m.departmentId === 'dept-raw');
  container.innerHTML = rawMachines.map(m => createMachineCard(m)).join('');
  
  container.querySelectorAll('.machine-card').forEach(card => {
    card.addEventListener('click', () => {
      const machine = machines.find(m => m.id === card.dataset.id);
      openDialog(machine);
    });
  });
}

// Render HT section
function renderHTSection() {
  const container = document.getElementById('ht-grid');
  const htMachines = machines.filter(m => m.departmentId === 'dept-ht' && m.subType === 'HT');
  container.innerHTML = htMachines.map(m => createMachineCard(m)).join('');
  
  container.querySelectorAll('.machine-card').forEach(card => {
    card.addEventListener('click', () => {
      const machine = machines.find(m => m.id === card.dataset.id);
      openDialog(machine);
    });
  });
}

// Render SB section
function renderSBSection() {
  const container = document.getElementById('sb-grid');
  const sbMachines = machines.filter(m => m.departmentId === 'dept-ht' && m.subType === 'SB');
  container.innerHTML = sbMachines.map(m => createMachineCard(m)).join('');
  
  container.querySelectorAll('.machine-card').forEach(card => {
    card.addEventListener('click', () => {
      const machine = machines.find(m => m.id === card.dataset.id);
      openDialog(machine);
    });
  });
}

// Render MPI section
function renderMPISection() {
  const container = document.getElementById('mpi-grid');
  const mpiMachines = machines.filter(m => m.departmentId === 'dept-ht' && m.subType === 'MPI');
  container.innerHTML = mpiMachines.map(m => createMachineCard(m)).join('');
  
  container.querySelectorAll('.machine-card').forEach(card => {
    card.addEventListener('click', () => {
      const machine = machines.find(m => m.id === card.dataset.id);
      openDialog(machine);
    });
  });
}

// Dialog functions
function openDialog(machine) {
  selectedMachine = machine;
  document.getElementById('dialog-machine-name').textContent = machine.name;
  document.getElementById('status-select').value = machine.status;
  document.getElementById('product-input').value = machine.product;
  document.getElementById('customer-input').value = machine.customer;
  document.getElementById('dialog-overlay').classList.add('active');
}

function closeDialog() {
  document.getElementById('dialog-overlay').classList.remove('active');
  selectedMachine = null;
}

function saveDialog() {
  if (!selectedMachine) return;
  
  const status = document.getElementById('status-select').value;
  const product = document.getElementById('product-input').value;
  const customer = document.getElementById('customer-input').value;
  
  // Update machine in state
  const index = machines.findIndex(m => m.id === selectedMachine.id);
  if (index !== -1) {
    machines[index] = {
      ...machines[index],
      status,
      product,
      customer,
      lastUpdated: new Date().toISOString()
    };
    
    // Re-render
    renderForgingRows();
    renderRawShop();
    renderHTSection();
    renderSBSection();
    renderMPISection();
  }
  
  closeDialog();
}

// Initialize
function init() {
  // Display color-coded machine data in console
  displayMachinesWithColors();
  
  updateClock();
  setInterval(updateClock, 1000);
  
  renderForgingRows();
  renderRawShop();
  renderHTSection();
  renderSBSection();
  renderMPISection();
  
  // Dialog event listeners
  document.getElementById('dialog-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'dialog-overlay') closeDialog();
  });
  document.getElementById('btn-cancel').addEventListener('click', closeDialog);
  document.getElementById('btn-save').addEventListener('click', saveDialog);
  
  // Make displayMachinesWithColors available globally for manual commands
  window.showMachines = displayMachinesWithColors;
}

document.addEventListener('DOMContentLoaded', init);
