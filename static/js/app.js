const inventoryKey = 'orale_inventory';
const salesKey = 'orale_sales';

const inventoryForm = document.querySelector('[data-form="inventory"]');
const salesForm = document.querySelector('[data-form="sales"]');
const inventoryTable = document.querySelector('[data-table="inventory"]');
const salesTable = document.querySelector('[data-table="sales"]');

const kpiSales = document.getElementById('kpi-sales');
const kpiCount = document.getElementById('kpi-count');
const kpiAverage = document.getElementById('kpi-average');
const resetDay = document.getElementById('reset-day');

const readStorage = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
};

const writeStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

const renderInventory = () => {
    if (!inventoryTable) return;
    const items = readStorage(inventoryKey);
    inventoryTable.querySelectorAll('.table-row:not(.table-head)').forEach((row) => row.remove());
    items.slice().reverse().forEach((item) => {
        const price = Number(item.price) || 0;
        const row = document.createElement('div');
        row.className = 'table-row';
        row.innerHTML = `<span data-label="Producto">${item.item}</span><span data-label="Precio">$${price.toFixed(2)}</span><span data-label="Cantidad">${item.qty}</span><span data-label="Tipo">${item.type}</span>`;
        inventoryTable.appendChild(row);
    });
};

const renderSales = () => {
    if (!salesTable) return;
    const items = readStorage(salesKey);
    salesTable.querySelectorAll('.table-row:not(.table-head)').forEach((row) => row.remove());
    items.slice().reverse().forEach((item) => {
        const row = document.createElement('div');
        row.className = 'table-row';
        row.innerHTML = `<span data-label="Producto">${item.product}</span><span data-label="Total">$${item.total}</span><span data-label="Hora">${item.time}</span>`;
        salesTable.appendChild(row);
    });

    if (kpiSales && kpiCount && kpiAverage) {
        const total = items.reduce((sum, item) => sum + item.total, 0);
        const count = items.length;
        const average = count ? (total / count) : 0;
        kpiSales.textContent = `$${total.toFixed(2)}`;
        kpiCount.textContent = count;
        kpiAverage.textContent = `$${average.toFixed(2)}`;
    }
};

if (inventoryForm) {
    inventoryForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(inventoryForm);
        const item = data.get('item');
        const price = Number(data.get('price'));
        const qty = Number(data.get('qty'));
        const type = data.get('type');
        if (!item || !price || !qty || !type) return;
        const items = readStorage(inventoryKey);
        items.push({ item, price, qty, type });
        writeStorage(inventoryKey, items);
        inventoryForm.reset();
        renderInventory();
    });
}

if (salesForm) {
    salesForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(salesForm);
        const product = data.get('product');
        const total = Number(data.get('total'));
        if (!product || !total) return;
        const items = readStorage(salesKey);
        const time = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
        items.push({ product, total, time });
        writeStorage(salesKey, items);
        salesForm.reset();
        renderSales();
    });
}

if (resetDay) {
    resetDay.addEventListener('click', () => {
        writeStorage(salesKey, []);
        renderSales();
    });
}

const seedInventory = () => {
    const existing = readStorage(inventoryKey);
    if (existing.length) return;
    const defaults = [
        { item: 'Taro 355 ml', price: 69.0 },
        { item: 'Chocolate blanco 355 ml', price: 64.0 },
        { item: 'Cookies and cream 355 ml', price: 64.0 },
        { item: 'Matcha 355 ml', price: 69.0 },
        { item: 'Chocoarándano 355 ml', price: 70.0 },
        { item: 'Chocolate oscuro 355 ml', price: 64.0 },
        { item: 'Té chai 355 ml', price: 73.0 },
        { item: 'Mazapán 355 ml', price: 69.0 },
        { item: 'Red velvet 355 ml', price: 75.0 },
        { item: 'Soda italiana mora azul 355 ml', price: 69.0 },
        { item: 'Soda italiana de frambuesa 355 ml', price: 69.0 },
        { item: 'Soda italiana maracuyá 355 ml', price: 69.0 },
        { item: 'Soda italiana curasao azul 355 ml', price: 69.0 },
        { item: 'Soda italiana manzana verde 355 ml', price: 69.0 },
        { item: 'Tisana de coco mango 355 ml', price: 54.0 },
        { item: 'Tisana de frutos del bosque 355 ml', price: 54.0 },
        { item: 'Tisana de maracuyá 355 ml', price: 54.0 },
        { item: 'Tisana de piña encanelada 355 ml', price: 54.0 },
        { item: 'Tisana guayaba en ponche 355 ml', price: 54.0 },
        { item: 'Expreso doble 4 oz', price: 44.0 },
        { item: 'Café americano 355 ml', price: 35.0 },
        { item: 'Expreso 2 oz', price: 31.0 },
        { item: 'Expreso cortado 4 oz', price: 35.0 },
        { item: 'Expreso turín 4 oz', price: 44.0 },
        { item: 'Expreso doble cortado 4 oz', price: 48.0 },
        { item: 'Flat white 8 oz', price: 56.0 },
        { item: 'Café moca 355 ml', price: 69.0 },
        { item: 'Capuchino crema irlandesa 355 ml', price: 75.0 },
        { item: 'Capuchino de cajeta 355 ml', price: 75.0 },
        { item: 'Dirty chai 355 ml', price: 88.0 },
        { item: 'Café moca blanco 355 ml', price: 69.0 },
        { item: 'Capuchino de rompope 355 ml', price: 81.0 },
        { item: 'Capuchino clásico 355 ml', price: 60.0 },
        { item: 'Capuchino de avellana 355 ml', price: 75.0 },
        { item: 'Capuchino macadamia 355 ml', price: 75.0 },
        { item: 'Capuchino de canela 355 ml', price: 75.0 },
        { item: 'Capuchino malvavisco tostado 355 ml', price: 75.0 },
        { item: 'Capuchino de vainilla francesa 355 ml', price: 75.0 },
        { item: 'Capuchino de caramelo 355 ml', price: 75.0 }
    ].map((item) => ({ ...item, qty: 0, type: 'Base' }));
    writeStorage(inventoryKey, defaults);
};

seedInventory();
renderInventory();
renderSales();
