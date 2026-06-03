import { Component, OnInit } from '@angular/core';
import {
  ConfirmEventType,
  ConfirmationService,
  MessageService,
} from 'primeng/api';
import { MilitaryGrade } from 'src/app/models/militaryGrade/military-grade.model';
import { MilitaryGradeService } from 'src/app/service/militaryGrade/military-grade.service';

@Component({
  selector: 'app-administracion-grados',
  templateUrl: './administracion-grados.component.html',
  styleUrls: ['./administracion-grados.component.css'],
  providers: [MessageService, ConfirmationService],
})

export class AdministracionGradosComponent implements OnInit {
  // variables para titulos
  pageTitle = 'ADMINISTRACIÓN DE GRADOS';
  modalTittle = '';

  // variables para los objetos en arreglo
  militaryGradeModel: MilitaryGrade[] = [];

  // objeto vacio de grado
  militaryGrade: MilitaryGrade = new MilitaryGrade();

  // variable para el modal
  displayModal: boolean;
  displayModalDelete: boolean;
  spinner: boolean = false;

  constructor(
    private militaryService: MilitaryGradeService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  /**
 * Metodo para cargar la informacion necesaria del formulario
 */
  loadData() {
    this.spinner = true;
    this.militaryService.getAll().subscribe({
      next: (data) => {
        this.militaryGradeModel = data;
        this.spinner = false;
      },
      error: (err) => {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Cargar La Información',
        });
      }
    });
  }

  /**
   * Metodo para crear un nuevo grado
   */
  newMilitaryGrade() {
    this.militaryGrade = new MilitaryGrade();
    this.displayModal = true;
    this.modalTittle = 'CREAR GRADO';
  }

  /**
   * Metodo para editar un grado
   * @param militaryGrade
   */
  editMilitaryGrade(militaryGrade: MilitaryGrade) {
    this.modalTittle = 'EDITAR GRADO';
    this.displayModal = true;
    this.spinner = true;
    this.militaryService.getById(militaryGrade.id).subscribe({
      next: (data) => {
        this.militaryGrade = data;
        this.spinner = false;
      },
      error: (err) => {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Cargar La Información Del Grado',
        });
      }
    });
  }

  /**
   * Metodo para guardar un grado editado o creado
   */
  onSubmit() {
    this.displayModal = false;
    this.militaryGrade.nombre = this.militaryGrade.nombre.toUpperCase();
    this.militaryGrade.sigla = this.militaryGrade.sigla.toUpperCase().replace(" ", "");
    this.spinner = true;
    if (this.modalTittle === 'CREAR GRADO') {
      this.militaryService.save(this.militaryGrade).subscribe({
        next: (response) => {
          if (response) {
            this.messageService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'Grado Creado Con Éxito',
            });
            this.spinner = false;
            this.loadData();
          } else {
            this.spinner = false;
            this.messageService.add({
              severity: 'warn',
              summary: 'Advertencia',
              detail: 'Este Grado Ya Existe En El Sistema.',
            });
          }
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Crear El Grado',
          });
          this.spinner = false;
        },
      });
    } else {
      this.militaryService.update(this.militaryGrade).subscribe({
        next: (response) => {
          if (response) {
            this.messageService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'Grado Actualizado Con Éxito',
            });
            this.spinner = false;
            this.loadData();
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Actualizar El Grado',
            });
            this.spinner = false;
          }
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Actualizar El Grado',
          });
          this.spinner = false;
        },
      });
    }
  }

  delete(militaryGrade: MilitaryGrade) {
    this.militaryGrade = militaryGrade;
    this.displayModalDelete = true;
  }

  confirmDelete() {
    this.displayModalDelete = false;
    this.spinner = true;
    this.militaryService.delete(this.militaryGrade.id).subscribe({
      next: (data) => {
        this.spinner = false;
        if (data) {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito!',
            detail: 'Grado Eliminado.',
          });
          this.loadData();
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Eliminar El Grado.',
          });
        }
      },
      error: (err) => {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Eliminar El Grado.',
        });
      }
    });
  }

  cancelDelete() {
    this.displayModalDelete = false;
    this.messageService.add({
      severity: 'warn',
      summary: 'Cancelado',
      detail: 'Eliminación Cancelada.',
    });
  }
}
