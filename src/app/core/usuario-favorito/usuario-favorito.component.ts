import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MessageService, ConfirmationService, Message, TreeNode } from 'primeng/api';
import { User } from 'src/app/models/user/user.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { FavoriteUserService } from 'src/app/service/favorite-user/favorite-user.service';

@Component({
  selector: 'app-usuario-favorito',
  templateUrl: './usuario-favorito.component.html',
  styleUrls: ['./usuario-favorito.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class UsuarioFavoritoComponent implements OnInit {

  @Output() userAsigned = new EventEmitter<User>(); // Emite el usuario seleccionado al componente que lo implemente
  @Input() isFirma: boolean = false; // Utilizado para saber si el documento sera asignado a un usuario para firmar
  spinner: boolean = false;
  loading: boolean = false;
  userSelected: User = new User();
  filteredUsers: TreeNode[] = [];
  // variable para los mensajes de alerta
  msgs: Message[] = [];

  constructor(
    private usuarioFavService: FavoriteUserService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private dataShared: DataSharedService
  ) {
  }

  ngOnInit() {
    this.loading = true;
    this.spinner = true;
    this.loadData();
  }

  loadData() {
    this.usuarioFavService.getAll().subscribe(data => {
      this.filteredUsers = data.map(user => ({
        label: user.nombre,
        data: user,
        leaf: true,
        selectable: true
      }));
      this.loading= false;
      this.spinner = false;
    }, error=>{
      this.spinner = false;
    });
  }
  
  delete(favUserId: number) {
    this.spinner = true;
    this.usuarioFavService.delete(favUserId).subscribe(data => {
      this.spinner = false;
      if (data.response) {
        this.messageService.add({
          severity: data.severity,
          summary: data.summary,
          detail: data.detail,
          life: data.life
        });
        this.loadData();
      } else {
        this.messageService.add({
          severity: data.severity,
          summary: data.summary,
          detail: data.detail,
          life: data.life
        });
      }
    }, error => {
      this.spinner = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No Se Logro Quitar El Usuario de Favoritos',
        life: 5000
      });
    });
  }

  onChange($event) {
    this.dataShared.setUserAsigned(this.userSelected);
    this.userAsigned.emit(this.userSelected); // Usuario seleccionado
  }
}
