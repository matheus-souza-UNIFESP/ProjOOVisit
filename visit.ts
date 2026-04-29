abstract class Document {
    constructor(
        public title: string
    ) {}

    abstract accept(v: Visitor): void
}

class Html extends Document {
    public body: string = 'html content here'

    accept(v: Visitor): void {
        v.visitHtml(this)
    }
}

class Xml extends Document {
    public body: string = 'xml content here'

    accept(v: Visitor): void {
        v.visitXml(this)
    }
}

class Pdf extends Document {
    public body: string = 'pdf content here'

    accept(v: Visitor): void {
        v.visitPdf(this)
    }
}

interface Visitor {
    visitHtml(doc: Html): void
    visitXml(doc: Xml): void
    visitPdf(doc: Pdf): void
}

class VisitorHtml implements Visitor {
    visitHtml(doc: Html): void {
        console.log('Documento já está em HTML')
    }

    visitXml(doc: Xml): void {
        console.log(`Convertendo ${doc.title} de XML para HTML`)
        doc.body = 'html content here'
    }

    visitPdf(doc: Pdf): void {
        console.log(`Convertendo ${doc.title} de PDF para HTML`)
        doc.body = 'html content here'
    }
}

class VisitorXml implements Visitor {
    visitHtml(doc: Html): void {
        console.log(`Convertendo ${doc.title} de HTML para XML`)
        doc.body = 'xml content here'
    }

    visitXml(doc: Xml): void {
        console.log('Documento já está em XML')
    }

    visitPdf(doc: Pdf): void {
        console.log(`Convertendo ${doc.title} de PDF para XML`)
        doc.body = 'xml content here'
    }
}

class VisitorPdf implements Visitor {
    visitHtml(doc: Html): void {
        console.log(`Convertendo ${doc.title} de HTML para PDF`)
        doc.body = 'pdf content here'
    }

    visitXml(doc: Xml): void {
        console.log(`Convertendo ${doc.title} de XML para PDF`)
        doc.body = 'pdf content here'
    }

    visitPdf(doc: Pdf): void {
        console.log('Documento já está em PDF')
    }
}

const rep1 = new Pdf('Report 1')
const rep2 = new Xml('Report 2')
const rep3 = new Html('Report 3')

const htmlConverter = new VisitorHtml()
const pdfConverter = new VisitorPdf()
const xmlConverter = new VisitorXml()

rep1.accept(htmlConverter)
rep2.accept(pdfConverter)
rep3.accept(xmlConverter)
