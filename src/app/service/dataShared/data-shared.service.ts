import { InstanceProcess } from './../../models/instanceProcess/instance-process.model';
import { Document } from './../../models/document/document.model';
import { Injectable } from '@angular/core';
import { Process } from 'src/app/models/process/process.model';
import { User } from 'src/app/models/user/user.model';
import { UtilService } from '../util/util.service';
import { AuthResponseDTO } from 'src/app/application/dto/auth/auth-response-dto';
import { UsersDocumentPhysicalService } from '../usersDocumentPhysical/users-document-physical.service';
import { CryptoService } from '../crypto/crypto-service.service';

@Injectable({
  providedIn: 'root',
})
export class DataSharedService {
  private process: Process = new Process();
  private userLogged: User = new User();
  private userAsigned: User = new User();
  private document: Document = new Document();
  private instanceProcess: InstanceProcess = new InstanceProcess();
  private documentData: File | null = null;

  constructor(private util: UtilService, private cryptoService: CryptoService,) {
  }

  public setProcess(process: Process) {
    this.process = process;
    localStorage.setItem('process', JSON.stringify(this.process));
  }

  public getProcess() {
    return this.process;
  }

  public cleanProcess(){
    this.process = new Process();
    localStorage.removeItem('process');
  }

  public setDocument(document: Document){
    this.document = document;
    localStorage.setItem('document', JSON.stringify(this.document));
  }

  public getDocument(){
    return this.document;
  }

  public cleanDocument(){
    this.document = new Document();
    localStorage.removeItem('document');
  }

  public setInstanceProcess(instanceProcess: InstanceProcess){
    this.instanceProcess = instanceProcess;
    localStorage.setItem('instanceDocument', JSON.stringify(this.instanceProcess));
  }

  public getInstanceProcess(){
    return this.instanceProcess;
  }

  public cleanInstanceProcess(){
    this.instanceProcess = new InstanceProcess();
    localStorage.removeItem('instanceDocument');
  }

  public setDocumentData(documentData: File){
    this.documentData = documentData;
    localStorage.setItem('documentData', JSON.stringify(this.documentData));
  }

  public getDocumentData(){
    return this.documentData;
  }

  public cleanDocumentData(){
    this.documentData = null;
    localStorage.removeItem('documentData');

  }

  public setUserAsigned(user: User){
    this.userAsigned = user;
    localStorage.setItem('userAsigned', JSON.stringify(this.userAsigned));
  }

  public getUserAsigned(){
    return this.userAsigned;
  }

  public cleanUserAsigned(){
    this.userAsigned = null;
    localStorage.removeItem('userAsigned');
  }
}
