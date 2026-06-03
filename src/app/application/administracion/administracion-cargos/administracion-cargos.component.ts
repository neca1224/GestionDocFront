import { Component, OnInit } from '@angular/core';
import {
  ConfirmEventType,
  ConfirmationService,
  MessageService,
} from 'primeng/api';
import { PositionService } from 'src/app/service/position/position.service';
import { PositionList } from 'src/app/models/position/position-list.model';
import { PositionSave } from 'src/app/models/position/position-save.model';
import { PositionView } from 'src/app/models/position/position-view.model';

@Component({
  selector: 'app-administracion-cargos',
  templateUrl: './administracion-cargos.component.html',
  styleUrls: ['./administracion-cargos.component.css'],
  providers: [MessageService, ConfirmationService],
})

export class AdministracionCargosComponent implements OnInit {
  // variables para titulos
  pageTitle = 'ADMINISTRACIÓN DE CARGOS';
  modalTittle = '';

  // variables para los objetos en arreglo
  positionModel: PositionList[] = [];
  positionOptions: PositionList[] = [];

  // objeto vacio de cargos
  position: PositionSave = new PositionSave();
  positionView: PositionView = new PositionView();

  // variable para el modal de dependencias
  displayModalPositions: boolean;
  displayModalPositionsDelete: boolean;
  positionModal: string;
  positionId: number;
  spinner: boolean = false;

  constructor(
    private positionService: PositionService,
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
    this.positionService.findAll().subscribe((response) => {
      this.positionModel = response;
      this.positionOptions = response;
      this.spinner = false;
    });
  }

  /**
   * Metodo para crear un nuevo cargo
   */
  newPosition() {
    this.positionView = new PositionView();
    this.displayModalPositions = true;
    this.modalTittle = 'CREAR CARGO';
  }

  /**
   * Metodo para editar un cargo
   * @param position
   */
  editPosition(position: PositionView) {

    this.modalTittle = 'EDITAR CARGO';
    this.displayModalPositions = true;
    this.spinner = true;
    this.positionService.getByPositionView(position.id).subscribe((data) => {
      this.positionView = data;
      this.spinner = false;
    });
  }

  /**
   * Metodo para guardar un cargo editado o creado
   */
  onSubmit() {
    this.displayModalPositions = false;
    this.position.nombre = this.positionView.nombre;
    this.position.nombre = this.position.nombre.toUpperCase();
    this.spinner = true;
    //Verificar que no exista actualmente el cargo a crear
    this.positionService.findByNombre(this.position.nombre).subscribe((data) => {
      if (data) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Cargo Ya Existe Actualmente',
        })
        this.spinner = false;
      } else {
        if (this.modalTittle === 'CREAR CARGO') {
          this.positionService.save(this.position).subscribe({
            next: (response) => {
              this.messageService.add({
                severity: 'success',
                summary: 'Éxito',
                detail: 'Cargo Creado Con Éxito',
              });
              this.spinner = false;
              this.loadData();
            },
            error: (err) => {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Logro Crear El Cargo',
              });
              this.spinner = false;
            },
          });
        } else {
          this.position.id = this.positionView.id;
          this.positionService.update(this.position).subscribe({
            next: (response) => {
              if (response) {
                this.messageService.add({
                  severity: 'success',
                  summary: 'Éxito',
                  detail: 'Cargo Actualizado Con Éxito',
                });
                this.spinner = false;
                this.loadData();
              }
            },
            error: (err) => {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Logro Actualizar El Cargo',
              });
              this.spinner = false;
            },
          });
        }
      }
    });
  }

  delete(position: PositionView){
    this.positionView = position;
    this.positionId = position.id;
    this.displayModalPositionsDelete = true;
  }

  confirmDeletePositions() {
    this.displayModalPositionsDelete = false;
    this.spinner = true;
    this.positionService.delete(this.positionId).subscribe(data => {
      this.spinner = false;
      if (data) {
        this.messageService.add({
          severity: 'success',
          summary: 'Confirmed',
          detail: 'Cargo Eliminado!',
        });
        this.spinner = true;
        this.loadData();
      } else {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Eliminar El Cargo!',
        });
      }
    });
  }

  cancelDeletePositions(){
    this.displayModalPositionsDelete = false;
    this.messageService.add({
      severity: 'warn',
      summary: 'Cancelado',
      detail: 'Eliminación Cancelada!',
    });
  }
}
