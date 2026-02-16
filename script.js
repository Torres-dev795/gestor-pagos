// Variables globales
let gastos = JSON.parse(localStorage.getItem('gastos')) || []
let filtroActual = 'todas'

// Elementos del DOM
const expenseForm = document.getElementById('expenseForm')
const descriptionInput = document.getElementById('description')
const amountInput = document.getElementById('amount')
const categorySelect = document.getElementById('category')
const expensesList = document.getElementById('expensesList')
const totalAmount = document.getElementById('totalAmount')
const emptyMessage = document.getElementById('emptyMessage')
const clearAllBtn = document.getElementById('clearAll')
const filterButtons = document.querySelectorAll('.filter-btn')

// Inicializar
function init() {
    renderGastos()
    actualizarTotal()
}

// Agregar gasto
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault()
    
    const nuevoGasto = {
        id: Date.now(),
        descripcion: descriptionInput.value.trim(),
        monto: parseFloat(amountInput.value),
        categoria: categorySelect.value,
        fecha: new Date().toLocaleDateString()
    }
    
    gastos.push(nuevoGasto)
    guardarGastos()
    renderGastos()
    actualizarTotal()
    
    // Limpiar formulario
    expenseForm.reset()
    descriptionInput.focus()
})

// Renderizar gastos
function renderGastos() {
    const gastosFiltrados = filtroActual === 'todas' 
        ? gastos 
        : gastos.filter(g => g.categoria === filtroActual)
    
    if (gastosFiltrados.length === 0) {
        expensesList.innerHTML = ''
        emptyMessage.classList.add('show')
        return
    }
    
    emptyMessage.classList.remove('show')
    
    expensesList.innerHTML = gastosFiltrados
        .sort((a, b) => b.id - a.id)
        .map(gasto => `
            <li class="expense-item">
                <div class="expense-info">
                    <div class="expense-description">
                        ${gasto.descripcion}
                    </div>
                    <span class="expense-category">${gasto.categoria}</span>
                    <span class="expense-date" style="margin-left: 10px; color: #999; font-size: 12px;">
                        ${gasto.fecha}
                    </span>
                </div>
                <span class="expense-amount">€${gasto.monto.toFixed(2)}</span>
                <button class="delete-btn" onclick="eliminarGasto(${gasto.id})">
                    Eliminar
                </button>
            </li>
        `).join('')
}

// Eliminar gasto
function eliminarGasto(id) {
    gastos = gastos.filter(g => g.id !== id)
    guardarGastos()
    renderGastos()
    actualizarTotal()
}

// Limpiar todos
clearAllBtn.addEventListener('click', () => {
    if (confirm('¿Estás seguro de eliminar todos los gastos?')) {
        gastos = []
        guardarGastos()
        renderGastos()
        actualizarTotal()
    }
})

// Filtros
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'))
        btn.classList.add('active')
        filtroActual = btn.dataset.filter
        renderGastos()
    })
})

// Actualizar total
function actualizarTotal() {
    const total = gastos.reduce((sum, gasto) => sum + gasto.monto, 0)
    totalAmount.textContent = `€${total.toFixed(2)}`
}

// Guardar en localStorage
function guardarGastos() {
    localStorage.setItem('gastos', JSON.stringify(gastos))
}

// Iniciar app
init()