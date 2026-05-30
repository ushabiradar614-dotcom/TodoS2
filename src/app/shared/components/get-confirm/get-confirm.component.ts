import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-git-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss'],
  // imports: [MatButtonModule]
})
export class GitConfirmComponent implements OnInit {

msg !: string
  constructor(private _matDialogRef : MatDialogRef<GitConfirmComponent>,
    @Inject(MAT_DIALOG_DATA)data : string
  ) { 
    // this.msg=data
  }

  ngOnInit(): void {
  }
onClose(flag:boolean){
  this._matDialogRef .close(flag)
  // this._matDialogRef.close()
}
}
