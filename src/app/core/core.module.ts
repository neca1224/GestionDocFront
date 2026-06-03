import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TreeDependenceComponent } from './tree-dependence/tree-dependence.component';
import { TreeTrdComponent } from './tree-trd/tree-trd.component';
import { TreeModule } from 'primeng/tree';
import { DialogModule } from 'primeng/dialog';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { SplitterModule } from 'primeng/splitter';
import { DividerModule } from 'primeng/divider';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TableModule } from 'primeng/table';
import { SidebarModule as PrimeSidebarModule } from 'primeng/sidebar';
import { MegaMenuModule } from 'primeng/megamenu';
import { SkeletonModule } from 'primeng/skeleton';
import {ContextMenuModule} from 'primeng/contextmenu';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputTextModule } from "primeng/inputtext";
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { PdfViewerModule } from 'ng2-pdf-viewer';

import { WorkflowButtonManagerComponent } from './workflow-button-manager/workflow-button-manager.component';
import { ButtonModule } from 'primeng/button';
import { TreeDependenceUsersComponent } from './tree-dependence-users/tree-dependence-users.component';
import { QuestionFormComponent } from './question-form/question-form.component';

import { SpinnerComponent } from './spinner/spinner.component';
import { PdfViewerComponent } from './pdf-viewer/pdf-viewer.component';
import { PdfViewerStickerComponent } from './pdf-viewer-sticker/pdf-viewer-sticker.component';
import { DropdownModule } from 'primeng/dropdown';
import { PdfViewerManComponent } from './pdf-viewer-man/pdf-viewer-man.component';
import { DialogExpedientesComponent } from './dialog-expedientes/dialog-expedientes.component';
import { MegamenuComponent } from './mega-menu/megamenu.component';
import { SidebarComponent } from './side-bar/sidebar.component';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { TreeDependenceUserDestinationComponent } from './tree-dependence-user-destination/tree-dependence-user-destination.component';
import { CropperJsComponent } from './cropper-js/cropper-js.component';
import { ViewerOrfeoComponent } from './viewer-orfeo/viewer-orfeo.component';
import { UsuarioFavoritoComponent } from './usuario-favorito/usuario-favorito.component';

@NgModule({
  declarations: [
    TreeDependenceComponent,
    TreeTrdComponent,
    WorkflowButtonManagerComponent,
    TreeDependenceUsersComponent,
    QuestionFormComponent,
    SpinnerComponent,
    PdfViewerComponent,
    PdfViewerStickerComponent,
    PdfViewerManComponent,
    DialogExpedientesComponent,
    MegamenuComponent,
    SidebarComponent,
    TreeDependenceUserDestinationComponent,
    CropperJsComponent,
    ViewerOrfeoComponent,
    UsuarioFavoritoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    TreeModule,
    DialogModule,
    ButtonModule,
    MessagesModule,
    MessageModule,
    ToastModule,
    ConfirmDialogModule,
    SplitterModule,
    DividerModule,
    RadioButtonModule,
    TableModule,
    DropdownModule,
    PrimeSidebarModule,
    MegaMenuModule,
    AutoCompleteModule,
    SkeletonModule,
    ContextMenuModule,
    MultiSelectModule,
    InputTextModule,
    InputNumberModule,
    InputSwitchModule,
    PdfViewerModule,
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  exports: [
    TreeDependenceComponent,
    TreeTrdComponent,
    WorkflowButtonManagerComponent,
    QuestionFormComponent,
    SpinnerComponent,
    PdfViewerComponent,
    PdfViewerStickerComponent,
    PdfViewerManComponent,
    DialogExpedientesComponent,
    MegamenuComponent,
    SidebarComponent,
    TreeDependenceUserDestinationComponent,
    CropperJsComponent,
    ViewerOrfeoComponent,
    UsuarioFavoritoComponent
  ]
})
export class CoreModule { }
