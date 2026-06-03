import { Component, OnInit } from '@angular/core';
import { EstadisticasService } from 'src/app/service/estadisticas/estadisticas.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import * as XLSX from 'xlsx';

/**
 * EstadisticasComponent:
 * Este componente se encarga de mostrar las estadísticas relacionadas con el estado
 * de los documentos (entrantes, trámite, enviados) del usuario actualmente autenticado.
 */
@Component({
  selector: 'app-estadisticas', // Selector utilizado en el HTML para instanciar el componente.
  templateUrl: './estadisticas.component.html', // Plantilla asociada al componente.
  styleUrls: ['./estadisticas.component.css'], // Estilos específicos del componente.
})
export class EstadisticasComponent implements OnInit {
  pageTitle = 'ESTADÍSTICAS';

  // Variable que almacena los datos del gráfico en el formato requerido por PrimeNG Chart.
  estadoDocumentos: any = [];
  // Datos de cantidad total de documentos por usuario
  cantidadTotalDocumentos: any = {};

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  /**
   * Constructor del componente.
   * @param estadisticasService Servicio para realizar las peticiones de estadísticas.
   * @param authService Servicio para obtener información del usuario autenticado.
   */
  constructor(
    private estadisticasService: EstadisticasService,
    private authService: AuthService,
  ) { }

  /**
   * Hook de inicialización del componente.
   * Se ejecuta cuando el componente ha sido creado.
   */
  ngOnInit(): void {
    this.loadEstadoDocumentos(); // Cargar las estadísticas de estado de documentos.
    this.loadCantidadTotalDocumentos(); // Cargar las estadísticas de documentos totales de usuario
  }

  /**
   * loadEstadoDocumentos:
   * Método para obtener y cargar el estado de documentos del usuario autenticado.
   */
  loadEstadoDocumentos(): void {
    // Obtener la información del usuario autenticado usando AuthService.
    const userInfo = this.authService.getUserInfo();

    // Validar si existe un usuario autenticado con un ID válido.
    if (userInfo?.id) {
      // Llamar al servicio que obtiene las estadísticas del usuario por su ID.
      this.estadisticasService
        .getEstadoDocumentosUsuario(userInfo.id)
        .subscribe({
          next: (data) => {
            this.prepareChartData(data); // Preparar los datos para el gráfico.
          },
          error: (err) => {
            // Manejo de errores en caso de fallo en la petición.
            console.error('Error Al Cargar El Estado De Documentos:', err);
          },
        });
    } else {
      // Mensaje de error si no hay usuario autenticado o el ID no es válido.
      console.error('Usuario No Autenticado O Sin Id Válido');
    }
  }
  /**
   * prepareChartData:
   * Método para transformar los datos recibidos en un formato compatible
   * con el gráfico de barras de PrimeNG.
   * @param data Datos obtenidos desde la API.
   */
  prepareChartData(data: any[]): void {
    // Extraer las etiquetas (nombres de estados: Entrantes, Trámite, Enviados)
    const labels = data.map((item) => item[1]);
    // Extraer los valores numéricos asociados a cada estado.
    const counts = data.map((item) => item[0]);

    // Asignar los datos en el formato requerido por PrimeNG Chart.
    this.estadoDocumentos = {
      labels: labels, // Etiquetas para el eje X.
      datasets: [
        {
          label: 'Estado De Documentos', // Título del gráfico.
          data: counts, // Valores para cada barra.
          backgroundColor: '#42A5F5', // Color de las barras.
          borderColor: '#1E88E5', // Color del borde de las barras.
          borderWidth: 1, // Ancho del borde de las barras.
        },
      ],
    };
  }
  /**
   * loadCantidadTotalDocumentos:
   * Método para obtener y cargar la cantidad total de documentos creados por el usuario autenticado.
   */
  loadCantidadTotalDocumentos(): void {
    const userInfo = this.authService.getUserInfo();
    if (userInfo?.id) {
      this.estadisticasService
        .getDocumentosByUsuario(userInfo.id)
        .subscribe({
          next: (data) => {
            this.prepareChartTotalData(data);
          },
          error: (err) =>
            console.error(
              'Error Al Cargar La Cantidad Total De Documentos:',
              err
            ),
        });
    } else {
      console.error('Usuario No Autenticado O Sin Id Válido');
    }
  }

  /**
   * prepareChartTotalData:
   * Método para transformar la cantidad total de documentos en un gráfico de barras.
   * @param data Datos obtenidos desde la API.
   */
  prepareChartTotalData(data: any): void {
    this.cantidadTotalDocumentos = {
      labels: ['Total De Documentos'], // Etiqueta única para la barra
      datasets: [
        {
          label: 'Cantidad Total',
          data: [data], // Valor numérico
          backgroundColor: '#66BB6A', // Verde primario
          borderColor: '#388E3C',
          borderWidth: 1,
        },
      ],
    };
  }

  /**
   * chartOptions:
   * Configuración de opciones para los gráficos.
   */
  chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'top' },
      tooltip: {
        callbacks: {
          label: (context: any) => `${context.label}: ${context.raw}`,
        },
      },
    },
    scales: {
      x: { title: { display: true, text: 'Categoría' } },
      y: { beginAtZero: true, title: { display: true, text: 'Cantidad' } },
    },
  };


  exportarExcel(chartData: any, nombreArchivo: string): void {
    if (!chartData || !chartData.labels || !chartData.datasets || !chartData.datasets[0].data) {
      console.error('Datos Del Gráfico Incompletos.');
      return;
    }
    const labels = chartData.labels; // Extraer nombres
    const cantidades = chartData.datasets[0].data; // Extraer cantidades

    // Combinar labels y cantidades en un array para el Excel
    const datosExcel = labels.map((nombre: string, index: number) => ({
      Nombre: nombre,
      Cantidad: cantidades[index],
    }));

    // Crear hoja y libro de Excel
    const hoja = XLSX.utils.json_to_sheet(datosExcel);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Datos');

    // Descargar el archivo con el nombre proporcionado
    XLSX.writeFile(libro, `${nombreArchivo}.xlsx`);
  };


  exportarExcelGeneral() {
    const userInfo = this.authService.getUserInfo();
    if (userInfo?.id) {
      this.estadisticasService.getEstadoDocumentosUsuarioDetail(userInfo.id)
        .subscribe({
          next: (data) => {
            const ordenBandejas = ["Entrantes", "Tramite", "Enviados"];

            const workbook: XLSX.WorkBook = XLSX.utils.book_new();

            ordenBandejas.forEach(bandeja => {
              const datosFiltrados = data
                .filter(item => item[3] === bandeja)
                .map(item => ({
                  Nombre: item[0],
                  "Tipo Radicado": item[1],
                  Radicado: item[2] ?? '',
                }));

              if (datosFiltrados.length > 0) {
                const hoja = XLSX.utils.json_to_sheet(datosFiltrados);
                XLSX.utils.book_append_sheet(workbook, hoja, bandeja);
              }
            });

            // Descargar el archivo
            XLSX.writeFile(workbook, 'General.xlsx');
          },
          error: (err) =>
            console.error(
              'Error Al Descargar El Excel General',
              err
            ),
        });
    } else {
      console.error('Usuario No Autenticado O Sin Id Válido');
    }
  }
}
