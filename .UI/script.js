let currentUser = null;
let currentUserRole = 'Клиент';

let Orders = [
    {
        id: '1',
        description: 'Шкаф-купе 2400x600x2200 мм, ЛДСП дуб сонома, профиль серебро',
        createdAt: new Date('2026-10-01T10:15:00'),
        author: 'Анна Соколова',
        photoLink: '',
        furnitureType: 'Шкаф-купе стандартный',
        status: 'В очереди',
        cost: 2450.00
    },
    {
        id: '2',
        description: 'Кухонный гарнитур угловой, фасады МДФ эмаль, фурнитура Blum',
        createdAt: new Date('2026-10-02T14:20:00'),
        author: 'Дмитрий Кийко',
        photoLink: '',
        furnitureType: 'Кухонный гарнитур',
        status: 'Согласован',
        cost: 5800.00
    },
    {
        id: '3',
        description: 'Письменный стол 1400x700 мм из массива дуба с тумбой',
        createdAt: new Date('2026-10-03T09:05:00'),
        author: 'Елена Морозова',
        photoLink: '',
        furnitureType: 'Стол письменный',
        status: 'В очереди',
        cost: 1520.00
    },
    {
        id: '4',
        description: 'Нестандартная тумба под ТВ в нишу гостиной, шпон ореха',
        createdAt: new Date('2026-10-04T16:40:00'),
        author: 'Артём Новиков',
        photoLink: 'https://example.com/photos/order-4.jpg',
        furnitureType: 'Нестандартная мебель',
        status: 'Отменён',
        cost: 1980.00
    },
    {
        id: '5',
        description: 'Встроенный шкаф в прихожую',
        createdAt: new Date('2026-10-05T11:30:00'),
        author: 'Елизавета Баранова',
        photoLink: '',
        furnitureType: 'Шкаф-купе стандартный',
        status: 'Согласован',
        cost: 6000.00
    },
    {
        id: '6',
        description: 'Прямая кухня 3200 мм, столешница кварц, доводчики Hettich',
        createdAt: new Date('2026-10-06T13:10:00'),
        author: 'Дмитрий Волков',
        photoLink: '',
        furnitureType: 'Кухонный гарнитур',
        status: 'В очереди',
        cost: 5400.00
    },
    {
        id: '7',
        description: 'Рабочий стол для кабинета с кабель-каналом, ЛДСП графит',
        createdAt: new Date('2026-10-07T08:50:00'),
        author: 'Ольга Павлова',
        photoLink: '',
        furnitureType: 'Стол письменный',
        status: 'Согласован',
        cost: 1190.00
    },
    {
        id: '8',
        description: 'Стеллаж-перегородка, массив ясеня',
        createdAt: new Date('2026-10-08T15:25:00'),
        author: 'Сергей Зайцев',
        photoLink: 'https://example.com/photos/order-8.jpg',
        furnitureType: 'Нестандартная мебель',
        status: 'Согласован',
        cost: 2290.00
    },
    {
        id: '9',
        description: 'Шкаф-купе трёхдверный 2700x600x2400 мм, белый глянец',
        createdAt: new Date('2026-10-09T12:00:00'),
        author: 'Анна Соколова',
        photoLink: '',
        furnitureType: 'Шкаф-купе стандартный',
        status: 'Согласован',
        cost: 3650.00
    },
    {
        id: '10',
        description: 'Кухонный гарнитур с пеналом под духовой шкаф и микроволновую печь',
        createdAt: new Date('2026-10-10T17:15:00'),
        author: 'Илья Романов',
        photoLink: '',
        furnitureType: 'Кухонный гарнитур',
        status: 'В очереди',
        cost: 4950.00
    },
    {
        id: '11',
        description: 'Угловой письменный стол для школьника с полками над столешницей',
        createdAt: new Date('2026-10-11T10:45:00'),
        author: 'Елена Морозова',
        photoLink: '',
        furnitureType: 'Стол письменный',
        status: 'Отменён',
        cost: 1750.00
    },
    {
        id: '12',
        description: 'Гардеробная система с выдвижными ящиками и брючницей',
        createdAt: new Date('2026-10-12T14:50:00'),
        author: 'Мария Смирнова',
        photoLink: 'https://example.com/photos/order-12.jpg',
        furnitureType: 'Нестандартная мебель',
        status: 'Согласован',
        cost: 4300.00
    },
    {
        id: '13',
        description: 'Шкаф-купе 1800x500x2100 мм в детскую комнату',
        createdAt: new Date('2026-10-13T09:30:00'),
        author: 'Кирилл Лебедев',
        photoLink: '',
        furnitureType: 'Шкаф-купе стандартный',
        status: 'В очереди',
        cost: 1890.00
    },
    {
        id: '14',
        description: 'Кухня П-образная, фасады плёнка ПВХ матовая',
        createdAt: new Date('2026-10-14T16:10:00'),
        author: 'Дмитрий Волков',
        photoLink: '',
        furnitureType: 'Кухонный гарнитур',
        status: 'Согласован',
        cost: 7900.00
    },
    {
        id: '15',
        description: 'Компактный письменный стол 1100x550 мм для ноутбука',
        createdAt: new Date('2026-10-15T11:20:00'),
        author: 'Алина Ковалёва',
        photoLink: '',
        furnitureType: 'Стол письменный',
        status: 'В очереди',
        cost: 890.00
    },
    {
        id: '16',
        description: 'Комод на высоких ножках под робот-пылесос, дуб крафт',
        createdAt: new Date('2026-10-16T13:40:00'),
        author: 'Максим Орлов',
        photoLink: 'https://example.com/photos/order-16.jpg',
        furnitureType: 'Нестандартная мебель',
        status: 'Согласован',
        cost: 1420.00
    },
    {
        id: '17',
        description: 'Шкаф-купе с матовым стеклом и подсветкой козырька',
        createdAt: new Date('2026-10-17T15:05:00'),
        author: 'Наталья Григорьева',
        photoLink: '',
        furnitureType: 'Шкаф-купе стандартный',
        status: 'В очереди',
        cost: 2980.00
    },
    {
        id: '18',
        description: 'Кухонный гарнитур в стиле минимализм без ручек (профиль Gola)',
        createdAt: new Date('2026-10-18T10:00:00'),
        author: 'Павел Кузнецов',
        photoLink: '',
        furnitureType: 'Кухонный гарнитур',
        status: 'Согласован',
        cost: 6150.00
    },
    {
        id: '19',
        description: 'Стол письменный с регулировкой высоты и ящиком для мелочей',
        createdAt: new Date('2026-10-19T12:35:00'),
        author: 'Елена Морозова',
        photoLink: '',
        furnitureType: 'Стол письменный',
        status: 'В очереди',
        cost: 2100.00
    },
    {
        id: '20',
        description: 'Мебельный комплект для офисной переговорной, массив бука',
        createdAt: new Date('2026-10-20T17:00:00'),
        author: 'Виктор Фёдоров',
        photoLink: 'https://example.com/photos/order-20.jpg',
        furnitureType: 'Нестандартная мебель',
        status: 'В очереди',
        cost: 5700.00
    }
];

class FurnitureInfoCollection {
    _items = [];

    constructor(items = []) {
        this._items = [];
        if (Array.isArray(items)) {
            this.addAll(items);
        }
    }

    _isValidDate(value) {
        return value instanceof Date && !Number.isNaN(value.getTime());
    }

    _normalizeDate(value) {
        if (value instanceof Date) return value;
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
    }

    _hasActiveFilter(filterConfig) {
        if (!filterConfig || typeof filterConfig !== 'object') return false;
        return Object.values(filterConfig).some(
            val => val !== undefined && val !== null && String(val).trim() !== ''
        );
    }

    _matchesFilter(item, filterConfig) {
        if (!this._hasActiveFilter(filterConfig)) {
            return true;
        }

        for (const [key, filterValue] of Object.entries(filterConfig)) {
            if (filterValue === undefined || filterValue === null || String(filterValue).trim() === '') {
                continue;
            }

            const itemValue = item[key];
            if (itemValue === undefined || itemValue === null) {
                return false;
            }

            if (key === 'createdAt') {
                const targetDate = this._normalizeDate(filterValue);
                const itemDate = this._normalizeDate(itemValue);
                if (!targetDate || !itemDate) return false;
                if (itemDate.toISOString().slice(0, 10) !== targetDate.toISOString().slice(0, 10)) {
                    return false;
                }
                continue;
            }

            if (typeof filterValue === 'string') {
                if (!String(itemValue).toLowerCase().includes(filterValue.toLowerCase().trim())) {
                    return false;
                }
            } else if (itemValue !== filterValue) {
                return false;
            }
        }

        return true;
    }

    _sortItems(items, filterConfig) {
        const copy = [...items];
        if (!this._hasActiveFilter(filterConfig)) {
            return copy.sort((a, b) =>
                String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
            );
        }
        return copy.sort((a, b) => this._normalizeDate(b.createdAt) - this._normalizeDate(a.createdAt));
    }

    validateObj(obj, isPartial = false) {
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
            return false;
        }

        if (!isPartial) {
            if (typeof obj.id !== 'string' || obj.id.trim() === '') return false;
            if (
                typeof obj.description !== 'string' ||
                obj.description.trim() === '' ||
                obj.description.length >= 200
            ) {
                return false;
            }
            if (!this._isValidDate(this._normalizeDate(obj.createdAt))) return false;
            if (typeof obj.author !== 'string' || obj.author.trim() === '') return false;
        } else {
            if ('id' in obj || 'author' in obj || 'createdAt' in obj) {
                return false;
            }
            if ('description' in obj) {
                if (
                    typeof obj.description !== 'string' ||
                    obj.description.trim() === '' ||
                    obj.description.length >= 200
                ) {
                    return false;
                }
            }
        }

        if ('photoLink' in obj && obj.photoLink !== undefined && typeof obj.photoLink !== 'string') {
            return false;
        }

        if ('cost' in obj && obj.cost !== undefined) {
            if (typeof obj.cost !== 'number' || Number.isNaN(obj.cost) || obj.cost < 0) {
                return false;
            }
        }

        return true;
    }

    getObjs(skip = 0, top = 10, filterConfig = null) {
        const safeSkip =
            typeof skip === 'number' && !Number.isNaN(skip) && skip >= 0 ? Math.floor(skip) : 0;
        const safeTop =
            typeof top === 'number' && !Number.isNaN(top) && top >= 0 ? Math.floor(top) : 10;

        const filtered = this._items.filter(item => this._matchesFilter(item, filterConfig));
        const sorted = this._sortItems(filtered, filterConfig);
        return sorted.slice(safeSkip, safeSkip + safeTop);
    }

    getAllObjs() {
        return [...this._items];
    }

    getObj(id) {
        if (typeof id !== 'string' || id.trim() === '') return null;
        return this._items.find(item => item.id === id) || null;
    }

    addObj(obj) {
        if (!this.validateObj(obj, false)) {
            return false;
        }
        const exists = this._items.some(item => item.id === obj.id);
        if (exists) {
            return false;
        }

        const prepared = {
            ...obj,
            createdAt: this._normalizeDate(obj.createdAt),
            photoLink: obj.photoLink || '',
            furnitureType: obj.furnitureType || 'Нестандартная мебель',
            status: obj.status || 'В очереди',
            cost: typeof obj.cost === 'number' ? obj.cost : 0
        };

        this._items.push(prepared);
        return true;
    }

    editObj(id, patch) {
        if (typeof id !== 'string' || id.trim() === '') return false;
        if (!this.validateObj(patch, true)) return false;

        const index = this._items.findIndex(item => item.id === id);
        if (index === -1) return false;

        this._items[index] = {
            ...this._items[index],
            ...patch
        };
        return true;
    }

    removeObj(id) {
        if (typeof id !== 'string' || id.trim() === '') return false;
        const index = this._items.findIndex(item => item.id === id);
        if (index === -1) return false;

        this._items.splice(index, 1);
        return true;
    }

    addAll(items) {
        if (!Array.isArray(items)) return [];
        const added = [];
        for (const item of items) {
            if (this.addObj(item)) {
                added.push(item);
            }
        }
        return added;
    }

    clear() {
        this._items = [];
    }

    count() {
        return this._items.length;
    }
}

class OrdersView {
    _listContainer;
    _countBadge;
    _userNameEl;
    _userRoleEl;
    _statusFilterEl;
    _authorFilterEl;
    _notificationBox;
    _notificationTitle;
    _notificationText;

    constructor() {
        this._listContainer = document.getElementById('orders-list');
        this._countBadge = document.getElementById('orders-count-badge');
        this._userNameEl = document.getElementById('current-user-name');
        this._userRoleEl = document.getElementById('current-user-role');
        this._statusFilterEl = document.getElementById('filter-status');
        this._authorFilterEl = document.getElementById('filter-author');
        this._notificationBox = document.getElementById('notification-box');
        this._notificationTitle = document.getElementById('notification-title');
        this._notificationText = document.getElementById('notification-text');
    }

    _formatDate(dateValue) {
        const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
        if (Number.isNaN(d.getTime())) return '—';
        return d.toLocaleString('ru-RU', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    renderUser(userName, role = 'Клиент') {
        if (this._userNameEl) {
            this._userNameEl.textContent = userName ? userName : 'не авторизован';
        }
        if (this._userRoleEl) {
            this._userRoleEl.textContent = userName ? role : 'Клиент';
        }

        const authOnlyEls = document.querySelectorAll('[data-auth-only="true"]');
        authOnlyEls.forEach(el => {
            el.style.display = userName ? '' : 'none';
        });
    }

    renderFilterOptions(allItems) {
        if (this._statusFilterEl) {
            const currentStatus = this._statusFilterEl.value;
            const statuses = [...new Set(allItems.map(o => o.status).filter(Boolean))];
            this._statusFilterEl.innerHTML = '<option value="">Все статусы</option>';
            statuses.forEach(st => {
                const opt = document.createElement('option');
                opt.value = st;
                opt.textContent = st;
                if (st === currentStatus) opt.selected = true;
                this._statusFilterEl.appendChild(opt);
            });
        }

        if (this._authorFilterEl) {
            const currentAuthor = this._authorFilterEl.value;
            const authors = [...new Set(allItems.map(o => o.author).filter(Boolean))];
            this._authorFilterEl.innerHTML = '<option value="">Все авторы</option>';
            authors.forEach(au => {
                const opt = document.createElement('option');
                opt.value = au;
                opt.textContent = au;
                if (au === currentAuthor) opt.selected = true;
                this._authorFilterEl.appendChild(opt);
            });
        }
    }

    renderNotification(title, message, isError = false) {
        if (!this._notificationBox) return;
        if (!message) {
            this._notificationBox.style.display = 'none';
            return;
        }
        this._notificationBox.style.display = 'block';
        this._notificationBox.style.borderColor = isError ? '#fecaca' : '#bbf7d0';
        this._notificationBox.style.backgroundColor = isError ? '#fef2f2' : '#f0fdf4';
        this._notificationBox.style.color = isError ? '#991b1b' : '#166534';

        if (this._notificationTitle) this._notificationTitle.textContent = title || 'Уведомление';
        if (this._notificationText) this._notificationText.textContent = message;
    }

    renderOrders(items, totalCount = null) {
        if (!this._listContainer) return;

        this._listContainer.innerHTML = '';

        if (this._countBadge) {
            const countText = totalCount !== null ? `${items.length} из ${totalCount}` : `${items.length}`;
            this._countBadge.textContent = `${countText} записей`;
        }

        if (!items || items.length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'Записи не найдены.';
            emptyMsg.style.color = '#64748b';
            emptyMsg.style.fontSize = '0.9rem';
            this._listContainer.appendChild(emptyMsg);
            return;
        }

        items.forEach(order => {
            const itemCard = document.createElement('div');
            itemCard.dataset.orderId = order.id;
            itemCard.style.border = '1px solid #e2e8f0';
            itemCard.style.borderRadius = '6px';
            itemCard.style.padding = '0.85rem 1rem';
            itemCard.style.marginBottom = '0.75rem';
            itemCard.style.backgroundColor = '#f8fafc';

            const topRow = document.createElement('div');
            topRow.style.display = 'flex';
            topRow.style.justifyContent = 'space-between';
            topRow.style.alignItems = 'center';
            topRow.style.marginBottom = '0.35rem';

            const titleEl = document.createElement('strong');
            titleEl.textContent = `Заказ #${order.id} — ${order.furnitureType || 'Изделие'}`;

            const statusBadge = document.createElement('span');
            statusBadge.className = 'badge';
            statusBadge.textContent = order.status || 'В очереди';

            topRow.appendChild(titleEl);
            topRow.appendChild(statusBadge);

            const descEl = document.createElement('p');
            descEl.textContent = order.description;
            descEl.style.marginBottom = '0.4rem';
            descEl.style.fontSize = '0.9rem';

            const metaEl = document.createElement('div');
            metaEl.style.fontSize = '0.8rem';
            metaEl.style.color = '#475569';
            const costStr = typeof order.cost === 'number' ? `${order.cost.toFixed(2)} BYN` : '—';
            const photoStr = order.photoLink ? ` | Фото: ${order.photoLink}` : '';
            metaEl.textContent = `Автор: ${order.author} | Дата: ${this._formatDate(order.createdAt)} | Стоимость: ${costStr}${photoStr}`;

            const actionsEl = document.createElement('div');
            actionsEl.dataset.authOnly = 'true';
            actionsEl.style.display = currentUser ? 'flex' : 'none';
            actionsEl.style.gap = '0.5rem';
            actionsEl.style.marginTop = '0.6rem';

            const infoEl = document.createElement('span');
            infoEl.textContent = `Режим пользователя: ${currentUser || ''} (${currentUserRole})`;
            infoEl.style.fontSize = '0.75rem';
            infoEl.style.color = '#64748b';
            actionsEl.appendChild(infoEl);

            itemCard.appendChild(topRow);
            itemCard.appendChild(descEl);
            itemCard.appendChild(metaEl);
            itemCard.appendChild(actionsEl);

            this._listContainer.appendChild(itemCard);
        });
    }
}

const ordersCollection = new FurnitureInfoCollection(Orders);
const ordersView = new OrdersView();

let currentFilterConfig = null;

function refreshPage() {
    ordersView.renderUser(currentUser, currentUserRole);
    ordersView.renderFilterOptions(ordersCollection.getAllObjs());
    const visibleOrders = ordersCollection.getObjs(0, 10, currentFilterConfig);
    ordersView.renderOrders(visibleOrders, ordersCollection.count());
}

const appModule = (function () {
    return {
        addObj(obj) {
            const ok = ordersCollection.addObj(obj);
            if (ok) {
                ordersView.renderNotification('Успешно', `Запись с ID "${obj.id}" добавлена.`);
                refreshPage();
            } else {
                ordersView.renderNotification('Ошибка', 'Не удалось добавить запись: проверьте поля и ID.', true);
            }
            return ok;
        },

        editObj(id, patch) {
            const ok = ordersCollection.editObj(id, patch);
            if (ok) {
                ordersView.renderNotification('Успешно', `Запись с ID "${id}" изменена.`);
                refreshPage();
            } else {
                ordersView.renderNotification('Ошибка', `Не удалось изменить запись с ID "${id}".`, true);
            }
            return ok;
        },

        removeObj(id) {
            const ok = ordersCollection.removeObj(id);
            if (ok) {
                ordersView.renderNotification('Успешно', `Запись с ID "${id}" удалена.`);
                refreshPage();
            } else {
                ordersView.renderNotification('Ошибка', `Не удалось удалить запись с ID "${id}".`, true);
            }
            return ok;
        },

        getObjs(skip = 0, top = 10, filterConfig = null) {
            return ordersCollection.getObjs(skip, top, filterConfig);
        },

        applyFilter(filterConfig = null) {
            currentFilterConfig = filterConfig;
            refreshPage();
            return ordersCollection.getObjs(0, 10, currentFilterConfig);
        },

        resetFilter() {
            currentFilterConfig = null;
            refreshPage();
        },

        setUser(userName, role = 'Дизайнер') {
            currentUser = userName || null;
            currentUserRole = currentUser ? role : 'Клиент';
            refreshPage();
        },

        getCollection() {
            return ordersCollection;
        }
    };
})();

window.app = appModule;

refreshPage();

/* 
Шпаргалка для проверки вызовов из косноли браузера:
Ctrl + Shift + j
app.setUser('Кристина Быкова', 'Дизайнер') 
app.addObj({ id: '21', description: 'Тумба в прихожую', createdAt: new Date(), author: 'Илья Романов', furnitureType: 'Шкаф-купе стандартный', status: 'В очереди', cost: 1800 })
app.editObj('21', { status: 'Согласован', cost: 2000 }) 
app.removeObj('21')
app.applyFilter({ author: 'Елена Морозова' })
app.resetFilter()
*/