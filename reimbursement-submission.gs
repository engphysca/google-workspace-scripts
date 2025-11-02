function onFormSubmission() {
  // Get Latest Form Response
  const form = FormApp.getActiveForm()
  formResponses = form.getResponses()
  latestResponse = formResponses[form.getResponses().length-1]

  // if no response, exit
  if (form.getResponses().length == 0) {
    return
  }

  // Get submission date and time
  const submissionDate = latestResponse.getTimestamp()

  // Get submission ID (response number, since this is latest response it is the total number of responses)
  const submissionId = form.getResponses().length

  // Get submitters email
  const submitterEmail = latestResponse.getRespondentEmail()

  // Get submitters name
  const submitterName = latestResponse.getItemResponses()[0].getResponse()
  
  // Create a new folder for receipt submission
  const baseFolder = DriveApp.getFolderById('1QxyfrjeMMe0q6clLnWWz2J1nqUQdJBth')
  // Folder name: Id - name - YYYY-MM-DD HH:MM:SS
  const folderName = submissionId + ' - ' + submitterName + ' - ' + Utilities.formatDate(submissionDate, 'GMT-6', 'YYYY-MM-dd HH:mm:ss')
  const folder = baseFolder.createFolder(folderName)

  // Give submitter access to folder
  folder.addEditor(submitterEmail)

  // Get shared link to folder
  const folderUrl = folder.getUrl()

  // Send email to submitter with information on submitting receipts
  const emailSubject = 'EP Club Reimbursement Request Receipt Submission #' + submissionId
  const emailBody = 'Hello ' + submitterName + ',\n\n' +
                    'Please upload your receipt images, scans or pdfs for your reimbursement request #' + submissionId +
                    ' to the following folder within the next five days: ' +
                    folderUrl + '\n\n' +
                    'Please name your receipts as follows: "YYYY-MM-DD - Vendor - Amount".\n\n' +
                    'If you have any questions, please contact VP Finance at epclub@ualberta.ca \n\n'
  MailApp.sendEmail(submitterEmail, emailSubject, emailBody)

  // Notify VP Finance of new submission
  const vpFinanceEmail = 'epclub+finance@ualberta.ca'
  const vpFinanceSubject = 'New EP Club Reimbursement Request Submission'
  const vpFinanceBody = 'Hello VP Finance,\n\n' +
                        'Reimbursement request #' + submissionId +
                        ' has been submitted by ' + submitterName + '.\n\n' +
                        'Please review the request and approve or deny it within the next five days.\n\n' +
                        'You can find the requests receipts here: ' + folderUrl + '\n\n' +
                        'If you have any questions, please contact ' + submitterName + ' at ' + submitterEmail + '\n\n'
  MailApp.sendEmail(vpFinanceEmail, vpFinanceSubject, vpFinanceBody)
}
