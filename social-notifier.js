class SocialNotifier extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.toastContainer = this.shadowRoot.querySelector('.toast-container');
    }

    notify(platform) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        let themeColor, actionText, userName, iconBgClass;
        
        if (platform === 'Instagram') {
            themeColor = '#E1306C';
            userName = 'Kennet';
            actionText = 'le dio ❤️ a tu foto';
            iconBgClass = 'ig-bg';
        } else if (platform === 'Facebook') {
            themeColor = '#1877F2';
            userName = 'Manish Tamang';
            actionText = 'comentó en tu publicación';
            iconBgClass = 'fb-bg';
        } else if (platform === 'Gmail') {
            themeColor = '#EA4335';
            userName = 'Equipo de Trabajo';
            actionText = 'te envió un nuevo correo';
            iconBgClass = 'gm-bg';
        }

        toast.style.borderLeftColor = themeColor;

        toast.innerHTML = `
            <div class="toast-header">
                <span class="toast-title">Nueva notificación</span>
                <button class="close-btn" aria-label="Close">
                    <svg class="close-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"></path>
                    </svg>
                </button>
            </div>
            <div class="toast-body">
                <div class="avatar-wrapper">
                    <div class="avatar">${userName.charAt(0)}</div>
                    <span class="platform-badge ${iconBgClass}">
                        <svg class="badge-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 18" fill="currentColor">
                            <path d="M18 4H16V9C16 10.0609 15.5786 11.0783 14.8284 11.8284C14.0783 12.5786 13.0609 13 12 13H9L6.846 14.615C7.17993 14.8628 7.58418 14.9977 8 15H11.667L15.4 17.8C15.5731 17.9298 15.7836 18 16 18C16.2652 18 16.5196 17.8946 16.7071 17.7071C16.8946 17.5196 17 17.2652 17 17V15H18C18.5304 15 19.0391 14.7893 19.4142 14.4142C19.7893 14.0391 20 13.5304 20 13V6C20 5.46957 19.7893 4.96086 19.4142 4.58579C19.0391 4.21071 18.5304 4 18 4Z" fill="currentColor"></path>
                            <path d="M12 0H2C1.46957 0 0.960859 0.210714 0.585786 0.585786C0.210714 0.960859 0 1.46957 0 2V9C0 9.53043 0.210714 10.0391 0.585786 10.4142C0.960859 10.7893 1.46957 11 2 11H3V13C3 13.1857 3.05171 13.3678 3.14935 13.5257C3.24698 13.6837 3.38668 13.8114 3.55279 13.8944C3.71889 13.9775 3.90484 14.0126 4.08981 13.996C4.27477 13.9793 4.45143 13.9114 4.6 13.8L8.333 11H12C12.5304 11 13.0391 10.7893 13.4142 10.4142C13.7893 10.0391 14 9.53043 14 9V2C14 1.46957 13.7893 0.960859 13.4142 0.585786C13.0391 0.210714 12.5304 0 12 0Z" fill="currentColor"></path>
                        </svg>
                    </span>
                </div>
                <div class="toast-content">
                    <div class="user-name">${userName}</div>
                    <div class="action-text">${actionText}</div>
                    <span class="time-text">hace unos segundos</span>
                </div>
            </div>
        `;

        this.toastContainer.appendChild(toast);

        // Animación de entrada
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Función para eliminar la notificación
        const removeToast = () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        };

        // Evento para el botón de cerrar ("X")
        const closeBtn = toast.querySelector('.close-btn');
        closeBtn.onclick = () => removeToast();

        // Autodestrucción después de 4 segundos
        setTimeout(() => removeToast(), 4000);
    }

    render() {
        this.shadowRoot.innerHTML = `
        <style>
            :host {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 20px;
                font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            }

            /* Contenedor Fijo Inferior Derecho */
            .toast-container {
                position: fixed;
                bottom: 20px;
                right: 20px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                z-index: 9999;
                align-items: flex-end;
                pointer-events: none;
            }

            /* --- DISEÑO DE LA NOTIFICACIÓN --- */
            .toast {
                width: 100%;
                max-width: 320px;
                padding: 16px;
                background-color: #1f2937; /* dark:bg-gray-800 */
                color: #d1d5db; /* dark:text-gray-300 */
                border-radius: 8px;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                border-left: 6px solid #ccc; /* La franja de color lateral por defecto */
                pointer-events: auto;

                transform: translateX(120%);
                opacity: 0;
                transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55); 
            }

            .toast.show {
                transform: translateX(0);
                opacity: 1;
            }

            .toast-header {
                display: flex;
                align-items: center;
                margin-bottom: 12px;
            }

            .toast-title {
                margin-bottom: 4px;
                font-size: 14px;
                font-weight: 600;
                color: #ffffff; /* dark:text-white */
            }

            .close-btn {
                margin-left: auto;
                background: transparent;
                border: none;
                color: #9ca3af;
                border-radius: 8px;
                padding: 6px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background-color 0.2s, color 0.2s;
            }
            .close-btn:hover {
                background-color: #374151; /* hover:bg-gray-700 */
                color: #ffffff;
            }
            .close-icon { width: 12px; height: 12px; }

            /* Cuerpo (Avatar y Texto) */
            .toast-body { display: flex; align-items: center; }

            .avatar-wrapper {
                position: relative;
                display: inline-block;
                flex-shrink: 0;
            }

            .avatar {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                background-color: #16a34a; /* bg-green-600 */
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 20px;
            }

            .platform-badge {
                position: absolute;
                bottom: 0;
                right: 0;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 24px;
                height: 24px;
                border-radius: 50%;
            }
            
            /* Colores de los iconos redondos chiquitos */
            .ig-bg { background-color: #E1306C; }
            .fb-bg { background-color: #1877F2; }
            .gm-bg { background-color: #EA4335; }

            .badge-icon { width: 12px; height: 12px; color: white; }

            /* Textos de la acción */
            .toast-content {
                margin-left: 12px;
                font-size: 14px;
                font-weight: 400;
            }
            .user-name {
                font-size: 14px;
                font-weight: 600;
                color: #ffffff;
            }
            .action-text { margin-bottom: 2px; }
            .time-text {
                font-size: 12px;
                font-weight: 500;
                color: #3b82f6; /* text-blue-500 */
            }

            /* --- ESTILOS DE LOS BOTONES DE PRUEBA --- */
            .buttons-container { display: flex; gap: 10px; }
            .main-btn {
                padding: 10px 15px;
                cursor: pointer;
                border: none;
                border-radius: 5px;
                color: white;
                font-weight: bold;
                transition: transform 0.1s;
            }
            .main-btn:active { transform: scale(0.95); }
            .btn-ig { background-color: #E1306C; }
            .btn-fb { background-color: #1877F2; }
            .btn-gm { background-color: #EA4335; }
            .main-btn:hover { opacity: 0.8; }
        </style>

        <div class="buttons-container">
            <button class="main-btn btn-ig" id="ig">Instagram</button>
            <button class="main-btn btn-fb" id="fb">Facebook</button>
            <button class="main-btn btn-gm" id="gm">Gmail</button>
        </div>

        <div class="toast-container"></div>
        `;

        this.shadowRoot.getElementById('ig').onclick = () => this.notify('Instagram');
        this.shadowRoot.getElementById('fb').onclick = () => this.notify('Facebook');
        this.shadowRoot.getElementById('gm').onclick = () => this.notify('Gmail');
    }
}

customElements.define('social-notifier', SocialNotifier);