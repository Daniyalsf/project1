// Exportable Helper Functions for Unit Testing
export function formatTime(date) {
  return date.toTimeString().split(' ')[0];
}

export function calculateAverageLoad(metrics) {
  if (!metrics || metrics.length === 0) return 0;
  const sum = metrics.reduce((acc, val) => acc + val, 0);
  return Math.round(sum / metrics.length);
}

export function generateMockMetric(current, min = 10, max = 90) {
  const delta = (Math.random() - 0.5) * 15; // Max change +/- 7.5
  let next = current + delta;
  if (next < min) next = min + Math.random() * 5;
  if (next > max) next = max - Math.random() * 5;
  return Math.round(next);
}

export function getContainerStatusClass(status) {
  switch (status) {
    case 'running':
      return 'status-running';
    case 'stopped':
      return 'status-stopped';
    case 'starting':
    case 'stopping':
    case 'restarting':
      return 'status-transitioning';
    default:
      return '';
  }
}

// Check if running in browser before doing DOM operations
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  // DOM Elements
  const themeToggle = document.getElementById('theme-toggle');
  const systemTime = document.getElementById('system-time');
  const cpuVal = document.getElementById('cpu-val');
  const cpuBar = document.getElementById('cpu-bar');
  const memVal = document.getElementById('mem-val');
  const memBar = document.getElementById('mem-bar');
  const netVal = document.getElementById('net-val');
  const netBar = document.getElementById('net-bar');
  const containerList = document.getElementById('container-list');
  const logConsole = document.getElementById('log-console');
  const clearLogsBtn = document.getElementById('clear-logs');

  // Initial State
  let currentMetrics = {
    cpu: 24,
    mem: 45,
    net: 120
  };

  let containers = [
    { id: 'web-srv', name: 'nginx-web-server', status: 'running', image: 'nginx:alpine', uptime: '3d 12h' },
    { id: 'api-gw', name: 'node-api-gateway', status: 'running', image: 'node:20-alpine', uptime: '1d 4h' },
    { id: 'db-main', name: 'postgres-db-main', status: 'stopped', image: 'postgres:15-alpine', uptime: '0s' }
  ];

  // Theme Toggle
  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    addLog(`System theme changed to ${newTheme.toUpperCase()}`, 'info');
  });

  // System Time
  setInterval(() => {
    systemTime.textContent = formatTime(new Date());
  }, 1000);
  systemTime.textContent = formatTime(new Date());

  // Metrics Simulator
  setInterval(() => {
    currentMetrics.cpu = generateMockMetric(currentMetrics.cpu, 5, 95);
    currentMetrics.mem = generateMockMetric(currentMetrics.mem, 20, 85);
    currentMetrics.net = generateMockMetric(currentMetrics.net, 10, 500); // Net in Mbps

    // Update CPU DOM
    cpuVal.textContent = `${currentMetrics.cpu}%`;
    cpuBar.style.width = `${currentMetrics.cpu}%`;

    // Update Memory DOM
    memVal.textContent = `${currentMetrics.mem}%`;
    memBar.style.width = `${currentMetrics.mem}%`;

    // Update Network DOM (Map 500 Mbps max to 100% width)
    const netPercentage = Math.min((currentMetrics.net / 500) * 100, 100);
    netVal.textContent = `${currentMetrics.net} Mbps`;
    netBar.style.width = `${netPercentage}%`;
  }, 2000);

  // Log Console Manager
  function addLog(message, type = 'info') {
    const timestamp = formatTime(new Date());
    const logPrefix = `[${timestamp}] [${type.toUpperCase()}]`;
    const logText = `${logPrefix} ${message}\n`;
    logConsole.textContent += logText;
    // Auto Scroll to bottom
    logConsole.parentElement.scrollTop = logConsole.parentElement.scrollHeight;
  }

  clearLogsBtn.addEventListener('click', () => {
    logConsole.textContent = '';
    addLog('System log console cleared', 'info');
  });

  // Container Orchestration Renderer
  function renderContainers() {
    containerList.innerHTML = '';
    containers.forEach(container => {
      const card = document.createElement('div');
      card.className = 'container-card';

      const infoSection = document.createElement('div');
      infoSection.className = 'container-info';
      
      const dot = document.createElement('span');
      dot.className = `status-indicator ${getContainerStatusClass(container.status)}`;
      
      const details = document.createElement('div');
      details.className = 'container-details';
      
      const name = document.createElement('span');
      name.className = 'container-name';
      name.textContent = container.name;
      
      const meta = document.createElement('span');
      meta.className = 'container-meta';
      meta.textContent = `${container.image} • Uptime: ${container.uptime}`;

      details.appendChild(name);
      details.appendChild(meta);
      infoSection.appendChild(dot);
      infoSection.appendChild(details);

      // Action Buttons
      const actions = document.createElement('div');
      actions.className = 'container-actions';

      const isTransitioning = ['starting', 'stopping', 'restarting'].includes(container.status);

      if (container.status === 'stopped') {
        const startBtn = document.createElement('button');
        startBtn.className = 'btn btn-secondary btn-sm btn-primary';
        startBtn.textContent = 'Start';
        startBtn.disabled = isTransitioning;
        startBtn.onclick = () => performContainerAction(container.id, 'start');
        actions.appendChild(startBtn);
      } else {
        const stopBtn = document.createElement('button');
        stopBtn.className = 'btn btn-secondary btn-sm';
        stopBtn.textContent = 'Stop';
        stopBtn.disabled = isTransitioning;
        stopBtn.onclick = () => performContainerAction(container.id, 'stop');

        const restartBtn = document.createElement('button');
        restartBtn.className = 'btn btn-secondary btn-sm';
        restartBtn.textContent = 'Restart';
        restartBtn.disabled = isTransitioning;
        restartBtn.onclick = () => performContainerAction(container.id, 'restart');

        actions.appendChild(restartBtn);
        actions.appendChild(stopBtn);
      }

      card.appendChild(infoSection);
      card.appendChild(actions);
      containerList.appendChild(card);
    });
  }

  function performContainerAction(id, action) {
    const containerIndex = containers.findIndex(c => c.id === id);
    if (containerIndex === -1) return;

    const container = containers[containerIndex];
    const prevStatus = container.status;

    addLog(`Initiated ${action} for container ${container.name}...`, 'warn');

    // Update status to transitioning
    if (action === 'start') {
      container.status = 'starting';
    } else if (action === 'stop') {
      container.status = 'stopping';
    } else if (action === 'restart') {
      container.status = 'restarting';
    }
    renderContainers();

    // Simulate Docker API latency
    setTimeout(() => {
      if (action === 'start') {
        container.status = 'running';
        container.uptime = '0s';
        addLog(`Container ${container.name} successfully started and serving traffic.`, 'success');
      } else if (action === 'stop') {
        container.status = 'stopped';
        container.uptime = '0s';
        addLog(`Container ${container.name} stopped successfully.`, 'info');
      } else if (action === 'restart') {
        container.status = 'running';
        container.uptime = '0s';
        addLog(`Container ${container.name} rebooted successfully.`, 'success');
      }
      renderContainers();
    }, 1500);
  }

  // Initial Logs & Render
  addLog('Apex DevOps Monitoring Dashboard initialized', 'success');
  addLog('Connection to Docker daemon established', 'info');
  renderContainers();
}
