import { EstadisticasFiltroDTO } from './../dto/estadisticas/EstadisticasFiltroDTO';
import { Component, OnInit } from '@angular/core';
import { EstadisticasService } from 'src/app/service/estadisticas/estadisticas.service';
import { ProcessService } from 'src/app/service/process/process.service';
import { UserService } from 'src/app/service/user/user.service';
import { Document } from 'src/app/models/document/document.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { InstanceProcess } from './../../models/instanceProcess/instance-process.model';
import * as XLSX from 'xlsx';
import { MessageService } from 'primeng/api';
import { finalize, forkJoin } from 'rxjs';
import { UserEstadisticaActive } from 'src/app/models/statistics/user-estadistica-active.model';
import { UserEstadisticaInactive } from 'src/app/models/statistics/user-estadistica-inactive.model';
import { ProcessList } from 'src/app/models/process/process-list';
@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
  styleUrls: ['./administracion.component.css'],
  providers: [MessageService],
})
export class AdministracionComponent implements OnInit {
  documento: Document = new Document();
  treeDependence: boolean = false;
  formDisabled: boolean = false;
  instanceProcess: InstanceProcess = new InstanceProcess();
  userEstadisticasActive: UserEstadisticaActive[] = [];
  userEstadisticasInactive: UserEstadisticaInactive[] = [];

  pageTitle = 'ESTADÍSTICAS DE ADMINISTRADOR';

  // Variables para las estadísticas bandeja entrada
  chartData: any;
  chartOptions: any;

  // Variables para las estadísticas bandeja enviados
  chartDataEnviados: any;
  chartOptionsEnviados: any;

  // Variables para las estadísticas por TRD
  chartDataTramite: any;
  chartOptionsTramite: any;

  // Variables para las estadísticas por TRD
  chartDataConsulta: any;
  chartOptionsConsulta: any;

  // Variables para las estadísticas de usuarios activos
  usuariosActivosData: any;
  usuariosActivosOptions: any;

  // Variables para las estadísticas de usuarios Inactivos
  usuariosInactivosData: any;
  usuariosInactivosOptions: any;

  //Variables para estadisticas con el filtro
  filtroUnidad: number; // Valor inicial para el filtro de unidad
  filtroUsuario: any[];
  filtroTipoRadicado: any[];
  filtroDependeciaPadre: number;

  usuarios: any[] = [];
  tiposRadicado: any[] = [];
  processes: ProcessList[] = [];

  fechaInicio?: Date;
  fechaFin?: Date;
  filtroDependencia: any[] = [];
  dependencias: { id: any; nombre: any }[];

  showCheckboxes: boolean = false;

  spinner: boolean = false;
  cargandoUsuarios: boolean = false;

  mostrarUsuariosActivos: boolean = false;
  mostrarUsuariosInactivos: boolean = false;
  snAplicarFiltro: boolean = false;

  constructor(
    private estadisticasService: EstadisticasService,
    private processService: ProcessService,
    private userService: UserService,
    private dataShared: DataSharedService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.spinner = true;
    this.loadData();
    this.loadActiveUsersDataChart();
    this.loadInactiveUsersDataChart();
  }

  mostrarGraficoUsuariosActivos(tipoUsuario) {
    if (tipoUsuario == 'A') {
      this.mostrarUsuariosActivos = true;
      this.loadActiveUsersDataChart();
    } else {
      this.mostrarUsuariosInactivos = true;
      this.loadInactiveUsersDataChart();
    }
  }

  showTreeDependence() {
    this.treeDependence = true;
    this.showCheckboxes = false;
  }

  hiddenTreeDependence() {
    this.treeDependence = false;
  }

  dependenceSelected(dependence: Dependence) {
    this.snAplicarFiltro = false;
    this.documento.dependenciaDestino = dependence;
    this.filtroDependeciaPadre = this.documento.dependenciaDestino.id;
    this.cargarDependencias();
    this.usuarios = null;
    this.cargarUsuarios(dependence);
    this.onInputChange(dependence);
  }

  onInputChange(event: any): void {
    if (localStorage.getItem('instanceDocument')) {
      this.dataShared.setInstanceProcess(this.instanceProcess);
    }
    this.dataShared.setDocument(this.documento);
  }

  formatFecha(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // +1 porque los meses van de 0 a 11
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  aplicarFiltros() {
    if (this.snAplicarFiltro) {
      this.spinner = true;
      this.loadChartData();
      this.loadChartDataEnviados();
      this.loadChartDataTramite();
      this.loadChartDataConsulta();
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No Hay Usuarios Asociados A Las Dependencias.',
      });
    }
  }

  loadData() {
    this.processService
      .getNameProcess()
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe((data) => {
        this.processes = data;
      });
  }

  cargarUsuarios(dependence) {
    this.cargandoUsuarios = true;
    this.estadisticasService
      .getAllActiveUserList(dependence.id)
      .pipe(finalize(() => (this.cargandoUsuarios = false)))
      .subscribe((data: any[][]) => {
        this.usuarios = data.map((item) => ({ id: item[0], nombre: item[1] }));
        if (this.usuarios.length > 0) {
          this.snAplicarFiltro = true;
        }
      });
  }

  cargarDependencias() {
    this.estadisticasService
      .getAllDependencias(this.filtroDependeciaPadre)
      .subscribe((data: any[][]) => {
        this.dependencias = data.map((item) => ({
          id: item[0],
          nombre: item[1],
        }));
      });
  }
  limpiarFiltros() {
    this.spinner = true;
    // Restablecer filtro de unidad
    this.filtroUnidad = null;
    this.filtroDependeciaPadre = null;
    this.documento.dependenciaDestino = null;
    // Restablecer checkboxes de usuarios
    this.filtroUsuario = null;
    // Restablecer checkboxes de tipos de radicado
    this.filtroTipoRadicado = null; // O el valor inicial que corresponda

    // Restablecer rango de fechas
    this.fechaInicio = undefined;
    this.fechaFin = undefined;
    this.loadChartData();
    this.loadChartDataEnviados();
    this.loadChartDataTramite();
    this.loadChartDataConsulta();
    this.spinner = false;
  }

  // ========================
  // Función para generar colores primarios aleatorios
  // ========================
  generatePrimaryColor(): string {
    const primaryColors = [
      '#FF5733', // Rojo
      '#33C1FF', // Azul claro
      '#FFC300', // Amarillo
      '#28B463', // Verde
      '#8E44AD', // Violeta
      '#FF8C00', // Naranja
      '#3498DB', // Azul vibrante
      '#E74C3C', // Rojo intenso
      '#F39C12', // Amarillo anaranjado
      '#1ABC9C', // Verde azulado
    ];
    const randomIndex = Math.floor(Math.random() * primaryColors.length);
    return primaryColors[randomIndex];
  }

  // ========================
  // Estadísticas bandeja entrada
  // ========================
  loadChartData(): void {
    let filtros = new EstadisticasFiltroDTO();
    filtros.dependenciaPadre = this.filtroUnidad
      ? null
      : this.filtroDependeciaPadre;
    filtros.dependenciaHija = this.filtroUnidad;
    filtros.fechaInicio = this.fechaInicio
      ? this.formatFecha(this.fechaInicio)
      : null;
    filtros.fechaFin = this.fechaFin ? this.formatFecha(this.fechaFin) : null;
    if (
      this.filtroTipoRadicado === undefined ||
      this.filtroTipoRadicado.length === 0
    ) {
      filtros.radicados = this.processes.map((item) => item.id);
    } else {
      filtros.radicados = this.filtroTipoRadicado;
    }
    if (this.filtroUsuario === undefined) {
      filtros.idUsuarios = this.usuarios.map((item) => item.id);
    } else {
      filtros.idUsuarios = this.filtroUsuario;
    }

    // 2. Llamar al servicio para enviar los datos al backend
    this.estadisticasService
      .getBandejaEntrada(filtros)
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe(
        (data) => {
          this.organizeDataForChart(data);
        },
        (error) => {
          console.error(
            'Error Al Cargar Las Estadísticas De La Bandeja De Entrada:',
            error
          );
        }
      );
  }

  organizeDataForChart(data: any[]): void {
    const groupedByTRD = this.groupByTRD(data);

    // Generar colores aleatorios para cada barra
    const randomColors = Object.keys(groupedByTRD.counts).map(() =>
      this.generatePrimaryColor()
    );

    this.chartData = {
      labels: Object.keys(groupedByTRD.counts),
      datasets: [
        {
          label: 'Cantidad de Documentos Generados',
          data: Object.values(groupedByTRD.counts),
          backgroundColor: randomColors, // Colores aleatorios
          borderColor: randomColors,
          borderWidth: 1,
        },
      ],
    };

    this.chartOptions = {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const label = context.label || '';
              const value = context.raw;
              return `${label}: ${value}`;
            },
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Bandeja de Entrada',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Cantidad de Documentos',
          },
          beginAtZero: true,
        },
      },
    };
  }

  groupByTRD(data: any[]): any {
    const grouped = {
      counts: {},
      dates: {},
    };

    data.forEach(([count, type]) => {
      if (!grouped.counts[type]) {
        grouped.counts[type] = 0;
      }
      grouped.counts[type] += count;
    });

    return grouped;
  }

  // ========================
  // Estadísticas bandeja enviados
  // ========================
  loadChartDataEnviados(): void {
    let filtros = new EstadisticasFiltroDTO();
    filtros.dependenciaPadre = this.filtroUnidad
      ? null
      : this.filtroDependeciaPadre;
    filtros.dependenciaHija = this.filtroUnidad;
    filtros.fechaInicio = this.fechaInicio
      ? this.formatFecha(this.fechaInicio)
      : null;
    filtros.fechaFin = this.fechaFin ? this.formatFecha(this.fechaFin) : null;
    if (
      this.filtroTipoRadicado === undefined ||
      this.filtroTipoRadicado.length === 0
    ) {
      filtros.radicados = this.processes.map((item) => item.id);
    } else {
      filtros.radicados = this.filtroTipoRadicado;
    }
    if (this.filtroUsuario === undefined) {
      filtros.idUsuarios = this.usuarios.map((item) => item.id);
    } else {
      filtros.idUsuarios = this.filtroUsuario;
    }
    // 2. Llamar al servicio para enviar los datos al backend
    this.estadisticasService.getBandejaEnviados(filtros).subscribe(
      (data) => {
        this.organizeDataForChartEnviados(data);
      },
      (error) => {
        console.error(
          'Error Al Cargar Las Estadísticas Bandeja Enviados:',
          error
        );
      }
    );
  }

  organizeDataForChartEnviados(data: any[]): void {
    const groupedByEnviados = this.groupByEnviados(data);

    // Generar colores aleatorios para cada barra
    const randomColors = Object.keys(groupedByEnviados.counts).map(() =>
      this.generatePrimaryColor()
    );

    this.chartDataEnviados = {
      labels: Object.keys(groupedByEnviados.counts),
      datasets: [
        {
          label: 'Cantidad De Documentos Generados',
          data: Object.values(groupedByEnviados.counts),
          backgroundColor: randomColors, // Colores aleatorios
          borderColor: randomColors,
          borderWidth: 1,
        },
      ],
    };

    this.chartOptionsEnviados = {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const label = context.label || '';
              const value = context.raw;
              return `${label}: ${value}`;
            },
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Bandeja De Enviados',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Cantidad De Documentos',
          },
          beginAtZero: true,
        },
      },
    };
  }

  groupByEnviados(data: any[]): any {
    const grouped = {
      counts: {},
      dates: {},
    };

    data.forEach(([count, type]) => {
      if (!grouped.counts[type]) {
        grouped.counts[type] = 0;
      }
      grouped.counts[type] += count;
    });

    return grouped;
  }

  // ========================
  // Estadísticas bandeja tramite
  // ========================
  loadChartDataTramite(): void {
    let filtros = new EstadisticasFiltroDTO();
    filtros.dependenciaPadre = this.filtroUnidad
      ? null
      : this.filtroDependeciaPadre;
    filtros.dependenciaHija = this.filtroUnidad;
    filtros.fechaInicio = this.fechaInicio
      ? this.formatFecha(this.fechaInicio)
      : null;
    filtros.fechaFin = this.fechaFin ? this.formatFecha(this.fechaFin) : null;
    if (
      this.filtroTipoRadicado === undefined ||
      this.filtroTipoRadicado.length === 0
    ) {
      filtros.radicados = this.processes.map((item) => item.id);
    } else {
      filtros.radicados = this.filtroTipoRadicado;
    }
    if (this.filtroUsuario === undefined) {
      filtros.idUsuarios = this.usuarios.map((item) => item.id);
    } else {
      filtros.idUsuarios = this.filtroUsuario;
    }
    // 2. Llamar al servicio para enviar los datos al backend
    this.estadisticasService.getBandejaTramite(filtros).subscribe(
      (data) => {
        this.organizeDataForChartTramite(data);
      },
      (error) => {
        console.error(
          'Error Al Cargar Las Estadísticas Bandeja Enviados:',
          error
        );
      }
    );
  }

  organizeDataForChartTramite(data: any[]): void {
    const groupedByTramite = this.groupByTramite(data);

    // Generar colores aleatorios para cada barra
    const randomColors = Object.keys(groupedByTramite.counts).map(() =>
      this.generatePrimaryColor()
    );

    this.chartDataTramite = {
      labels: Object.keys(groupedByTramite.counts),
      datasets: [
        {
          label: 'Cantidad De Documentos Generados',
          data: Object.values(groupedByTramite.counts),
          backgroundColor: randomColors, // Colores aleatorios
          borderColor: randomColors,
          borderWidth: 1,
        },
      ],
    };

    this.chartOptionsTramite = {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const label = context.label || '';
              const value = context.raw;
              return `${label}: ${value}`;
            },
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Bandeja De Tramite',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Cantidad De Documentos',
          },
          beginAtZero: true,
        },
      },
    };
  }

  groupByTramite(data: any[]): any {
    const grouped = {
      counts: {},
      dates: {},
    };

    data.forEach(([count, type]) => {
      if (!grouped.counts[type]) {
        grouped.counts[type] = 0;
      }
      grouped.counts[type] += count;
    });

    return grouped;
  }

  // ========================
  // Estadísticas bandeja entrada
  // ========================
  loadChartDataConsulta(): void {
    let filtros = new EstadisticasFiltroDTO();
    filtros.dependenciaPadre = this.filtroUnidad
      ? null
      : this.filtroDependeciaPadre;
    filtros.dependenciaHija = this.filtroUnidad;
    filtros.fechaInicio = this.fechaInicio
      ? this.formatFecha(this.fechaInicio)
      : null;
    filtros.fechaFin = this.fechaFin ? this.formatFecha(this.fechaFin) : null;
    if (
      this.filtroTipoRadicado === undefined ||
      this.filtroTipoRadicado.length === 0
    ) {
      filtros.radicados = this.processes.map((item) => item.id);
    } else {
      filtros.radicados = this.filtroTipoRadicado;
    }
    if (this.filtroUsuario === undefined) {
      filtros.idUsuarios = this.usuarios.map((item) => item.id);
    } else {
      filtros.idUsuarios = this.filtroUsuario;
    }

    // 2. Llamar al servicio para enviar los datos al backend
    this.estadisticasService
      .getBandejaConsulta(filtros)
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe(
        (data) => {
          this.organizeDataForChartConsulta(data);
        },
        (error) => {
          console.error('Error Al Cargar Las Estadísticas Por Trd:', error);
        }
      );
  }

  organizeDataForChartConsulta(data: any[]): void {
    const groupedByConsulta = this.groupByConsulta(data);

    // Generar colores aleatorios para cada barra
    const randomColors = Object.keys(groupedByConsulta.counts).map(() =>
      this.generatePrimaryColor()
    );

    this.chartDataConsulta = {
      labels: Object.keys(groupedByConsulta.counts),
      datasets: [
        {
          label: 'Cantidad De Documentos Generados',
          data: Object.values(groupedByConsulta.counts),
          backgroundColor: randomColors, // Colores aleatorios
          borderColor: randomColors,
          borderWidth: 1,
        },
      ],
    };

    this.chartOptionsConsulta = {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => {
              const label = context.label || '';
              const value = context.raw;
              return `${label}: ${value}`;
            },
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Bandeja De Consulta',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Cantidad De Documentos',
          },
          beginAtZero: true,
        },
      },
    };
  }

  groupByConsulta(data: any[]): any {
    const grouped = {
      counts: {},
      dates: {},
    };

    data.forEach(([count, type]) => {
      if (!grouped.counts[type]) {
        grouped.counts[type] = 0;
      }
      grouped.counts[type] += count;
    });

    return grouped;
  }

  // ========================
  // Estadísticas de Usuarios Activos
  // ========================
  loadActiveUsersDataChart(): void {
    this.estadisticasService.getUsuariosActivos().subscribe(
      (data) => {
        this.organizeUsuariosActivosData(data);
      },
      (error) => {
        console.error('Error Al Cargar Usuarios Activos:', error);
      }
    );
    this.estadisticasService
      .getNombreUsuariosActivosDependencias()
      .subscribe((response) => {
        this.userEstadisticasActive = response;
      });
  }

  organizeUsuariosActivosData(data: any[]): void {
    const monthMap: { [key: string]: number } = {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    };

    // Crear una lista completa de meses en orden
    const allMonths = Object.keys(monthMap).sort(
      (a, b) => monthMap[a] - monthMap[b]
    );

    // Ordenar los datos por año y mes
    const sortedData = data.sort(([_, dateA], [__, dateB]) => {
      const [yearA, monthA] = dateA.split(' - ');
      const [yearB, monthB] = dateB.split(' - ');

      return (
        parseInt(yearA) - parseInt(yearB) || monthMap[monthA] - monthMap[monthB]
      );
    });

    // Agrupar los datos por año
    const groupedByYear: { [key: string]: number[] } = {};
    sortedData.forEach(([count, date]) => {
      const [year, month] = date.split(' - ');

      if (!groupedByYear[year]) {
        groupedByYear[year] = Array(allMonths.length).fill(0); // Inicializar todos los meses con 0
      }

      const monthIndex = allMonths.indexOf(month); // Índice del mes
      groupedByYear[year][monthIndex] = count; // Asignar el conteo al índice correspondiente
    });

    // Crear datasets con colores aleatorios
    const datasets = Object.keys(groupedByYear).map((year) => {
      return {
        label: `Año ${year}`,
        backgroundColor: groupedByYear[year].map(() =>
          this.generatePrimaryColor()
        ),
        borderColor: groupedByYear[year].map(() => this.generatePrimaryColor()),
        data: groupedByYear[year],
      };
    });

    // Configurar los datos del gráfico
    this.usuariosActivosData = {
      labels: allMonths, // Usar todos los meses como etiquetas
      datasets: datasets,
    };

    // Opciones del gráfico
    // this.usuariosActivosOptions = {
    //   plugins: {
    //     legend: {
    //       display: true,
    //       position: 'top',
    //     },
    //     tooltip: {
    //       callbacks: {
    //         label: (context: any) => {
    //           const label = context.dataset.label || '';
    //           const value = context.raw;
    //           return `${label}: ${value} usuarios`;
    //         },
    //       },
    //     },
    //   },
    //   scales: {
    //     x: {
    //       title: {
    //         display: true,
    //         text: 'Mes',
    //       },
    //     },
    //     y: {
    //       title: {
    //         display: true,
    //         text: 'Cantidad de Usuarios Activos',
    //       },
    //       beginAtZero: true,
    //     },
    //   },
    // };
  }

  // ========================
  // Estadísticas de Usuarios Inactivos
  // ========================
  loadInactiveUsersDataChart(): void {
    this.estadisticasService.getUsuariosInactivos().subscribe(
      (data) => {
        this.organizeUsuariosInactivosData(data);
      },
      (error) => {
        console.error('Error Al Cargar Usuarios Inactivos:', error);
      }
    );
    this.estadisticasService
      .getNombreUsuariosInactivosDependencias()
      .subscribe((response) => {
        this.userEstadisticasInactive = response;
      });
  }

  organizeUsuariosInactivosData(data: any[]): void {
    const monthMap: { [key: string]: number } = {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    };

    // Crear una lista completa de meses en orden
    const allMonths = Object.keys(monthMap).sort(
      (a, b) => monthMap[a] - monthMap[b]
    );

    // Ordenar los datos por año y mes
    const sortedData = data.sort(([_, dateA], [__, dateB]) => {
      const [yearA, monthA] = dateA.split(' - ');
      const [yearB, monthB] = dateB.split(' - ');

      return (
        parseInt(yearA) - parseInt(yearB) || monthMap[monthA] - monthMap[monthB]
      );
    });

    // Agrupar los datos por año
    const groupedByYear: { [key: string]: number[] } = {};
    sortedData.forEach(([count, date]) => {
      const [year, month] = date.split(' - ');

      if (!groupedByYear[year]) {
        groupedByYear[year] = Array(allMonths.length).fill(0); // Inicializar todos los meses con 0
      }

      const monthIndex = allMonths.indexOf(month); // Índice del mes
      groupedByYear[year][monthIndex] = count; // Asignar el conteo al índice correspondiente
    });

    // Crear datasets con colores aleatorios
    const datasets = Object.keys(groupedByYear).map((year) => {
      return {
        label: `Año ${year}`,
        backgroundColor: groupedByYear[year].map(() =>
          this.generatePrimaryColor()
        ),
        borderColor: groupedByYear[year].map(() => this.generatePrimaryColor()),
        data: groupedByYear[year],
      };
    });

    // Configurar los datos del gráfico
    this.usuariosInactivosData = {
      labels: allMonths, // Usar todos los meses como etiquetas
      datasets: datasets,
    };

    // Opciones del gráfico
    // this.usuariosInactivosOptions = {
    //   plugins: {
    //     legend: {
    //       display: true,
    //       position: 'top',
    //     },
    //     tooltip: {
    //       callbacks: {
    //         label: (context: any) => {
    //           const label = context.dataset.label || '';
    //           const value = context.raw;
    //           return `${label}: ${value} usuarios`;
    //         },
    //       },
    //     },
    //   },
    //   scales: {
    //     x: {
    //       title: {
    //         display: true,
    //         text: 'Mes',
    //       },
    //     },
    //     y: {
    //       title: {
    //         display: true,
    //         text: 'Cantidad de Usuarios Inactivos',
    //       },
    //       beginAtZero: true,
    //     },
    //   },
    // };
  }

  exportarExcelGeneral() {
    let filtros = new EstadisticasFiltroDTO();
    filtros.dependenciaPadre = this.filtroUnidad
      ? null
      : this.filtroDependeciaPadre;
    filtros.dependenciaHija = this.filtroUnidad;
    filtros.fechaInicio = this.fechaInicio
      ? this.formatFecha(this.fechaInicio)
      : null;
    filtros.fechaFin = this.fechaFin ? this.formatFecha(this.fechaFin) : null;
    if (
      this.filtroTipoRadicado === undefined ||
      this.filtroTipoRadicado.length === 0
    ) {
      filtros.radicados = this.processes.map((item) => item.id);
    } else {
      filtros.radicados = this.filtroTipoRadicado;
    }
    if (this.filtroUsuario === undefined) {
      filtros.idUsuarios = this.usuarios.map((item) => item.id);
    } else {
      filtros.idUsuarios = this.filtroUsuario;
    }

    forkJoin({
      entrada: this.estadisticasService.getBandejaEntradaGeneral(filtros),
      enviados: this.estadisticasService.getBandejaEnviadosGeneral(filtros),
      tramite: this.estadisticasService.getBandejaTramitesGeneral(filtros),
    })
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe({
        next: ({ entrada, enviados, tramite }) => {
          const libro = XLSX.utils.book_new();

          const datosExcelEntrada = entrada.map((item) => ({
            Nombre: item[0],
            Tipo_Radicado: item[1],
            Radicado: item[2],
          }));
          const hojaEntrada = XLSX.utils.json_to_sheet(datosExcelEntrada);
          XLSX.utils.book_append_sheet(libro, hojaEntrada, 'Entrada');

          const datosExcelEnviados = enviados.map((item) => ({
            Nombre: item[0],
            Tipo_Radicado: item[1],
            Radicado: item[2],
          }));
          const hojaEnviados = XLSX.utils.json_to_sheet(datosExcelEnviados);
          XLSX.utils.book_append_sheet(libro, hojaEnviados, 'Enviados');

          const datosExcelTramite = tramite.map((item) => ({
            Nombre: item[0],
            Tipo_Radicado: item[1],
            Radicado: item[2],
          }));
          const hojaTramite = XLSX.utils.json_to_sheet(datosExcelTramite);
          XLSX.utils.book_append_sheet(libro, hojaTramite, 'Tramite');

          XLSX.writeFile(libro, 'General.xlsx');
        },
        error: (error) => {
          console.error('Error Al Cargar Alguna De Las Estadísticas: ', error);
        },
      });
  }

  exportarExcel(
    chartData: any,
    nombreArchivo: string,
    nombreHoja: string
  ): void {
    if (
      !chartData ||
      !chartData.labels ||
      !chartData.datasets ||
      !chartData.datasets[0].data
    ) {
      console.error('Datos Del Gráfico Incompletos.');
      return;
    }

    const labels = chartData.labels; // Extraer nombres
    const cantidades = chartData.datasets[0].data; // Extraer cantidades

    // Agrupar por nombre sumando cantidades
    const agrupados: Record<string, number> = {};

    labels.forEach((nombre: string, index: number) => {
      agrupados[nombre] = (agrupados[nombre] || 0) + cantidades[index];
    });

    // Convertir el objeto agrupado a un array para el Excel
    const datosExcel = Object.entries(agrupados).map(([nombre, cantidad]) => ({
      Nombre: nombre,
      Cantidad: cantidad,
    }));

    // Crear hoja y libro de Excel
    const hoja = XLSX.utils.json_to_sheet(datosExcel);
    const libro = XLSX.utils.book_new();

    // Asignar el nombre de la hoja dinámicamente
    XLSX.utils.book_append_sheet(libro, hoja, nombreHoja);

    // Descargar el archivo con el nombre proporcionado
    XLSX.writeFile(libro, `${nombreArchivo}.xlsx`);
  }

  exportarExcelConHojas(
    chartData: any,
    nombreArchivo: string,
    isUserActive: boolean
  ): void {
    if (!chartData || !chartData.labels || !chartData.datasets) {
      console.error('Datos Del Gráfico Incompletos.');
      return;
    }
    const libro = XLSX.utils.book_new(); // Crear un nuevo libro de Excel

    // Recorrer cada dataset (cada año)
    chartData.datasets.forEach((dataset: any) => {
      const nombreHoja = dataset.label; // Nombre de la hoja (ejemplo: "Año 2024")
      // Combinar labels (meses) y datos (valores del año) en un array de objetos
      const datosExcel = chartData.labels.map(
        (nombre: string, index: number) => ({
          Mes: nombre,
          Cantidad: dataset.data[index],
        })
      );

      // Crear hoja con los datos del año actual
      const hoja = XLSX.utils.json_to_sheet(datosExcel);

      // Añadir hoja al libro
      XLSX.utils.book_append_sheet(libro, hoja, nombreHoja);
    });

    if (isUserActive) {
      const datosUserEstadisticas = this.userEstadisticasActive.map(
        (estadistica) => ({
          Nombre: estadistica.nombreUsuario,
          Unidad: estadistica.nombreDependencia,
        })
      );

      const hojaVacia = XLSX.utils.json_to_sheet(datosUserEstadisticas);
      XLSX.utils.book_append_sheet(libro, hojaVacia, 'Usuarios Activos Unidad');
    } else {
      const datosUserEstadisticas = this.userEstadisticasInactive.map(
        (estadistica) => ({
          Nombre: estadistica.nombreUsuario,
          Unidad: estadistica.nombreDependencia,
        })
      );

      const hojaVacia = XLSX.utils.json_to_sheet(datosUserEstadisticas);
      XLSX.utils.book_append_sheet(
        libro,
        hojaVacia,
        'Usuarios Inactivos Unidad'
      );
    }

    // Descargar el archivo con el nombre proporcionado
    XLSX.writeFile(libro, `${nombreArchivo}.xlsx`);
  }
}
