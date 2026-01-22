import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { Printer, X, Globe } from 'lucide-react'; // Usamos iconos para que se vea pro

export default function PrintView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [types, setTypes] = useState([]);
  const [lang, setLang] = useState('es');

  useEffect(() => {
    fetch(`${API_URL}/servicios/${id}`).then(res => res.json()).then(setData);
    fetch(`${API_URL}/config/tipos`).then(res => res.json()).then(setTypes);
  }, [id]);

  if (!data) return <div style={{ padding: 20 }}>Cargando recibo...</div>;

  const strings = lang === 'es' ? {
    title: 'Nota de venta', date: 'Fecha', time: 'Hora', client_info: 'Información del Cliente', name: 'Nombre', property: 'Propiedad', contracted_services: 'Servicios Contratados', type: 'Tipo', quantity: 'Cantidad', price: 'Importe', currency: 'Moneda', total: 'Total', total_mxn: 'Total MXN:', total_usd: 'Total USD:', observations: 'Observaciones', footer_note: 'Este documento es un comprobante de renta de servicio. No constituye un comprobante fiscal.',
    print: 'Imprimir Recibo', close: 'Cerrar', rental_service_from: 'Renta a partir de', rental_service_to: 'Renta hasta'
  } : {
    title: 'Sales Note', date: 'Date', time: 'Time', client_info: 'Client Information', name: 'Name', property: 'Property', contracted_services: 'Contracted Services', type: 'Type', quantity: 'Quantity', price: 'Price', currency: 'Currency', total: 'Total', total_mxn: 'Total MXN:', total_usd: 'Total USD:', observations: 'Observations', footer_note: 'This document is a rental service receipt. It is not a tax invoice.',
    print: 'Print Receipt', close: 'Close', rental_service_from: 'Rental Service from', rental_service_to: 'Rental Service to'
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('es-MX', {day:'2-digit', month:'2-digit', year:'numeric'}) : '';
  const formatTime = (d) => d ? new Date(d).toLocaleTimeString('es-MX', {hour:'2-digit', minute:'2-digit'}) : '';
  const translateService = (name) => { if (lang === 'es') return name; const f = types.find(t => t.nombre_es === name); return f ? f.nombre_en : name; };

  const totals = (data.servicios || []).reduce((acc, s) => {
    const sub = s.cantidad * s.importe;
    if (s.moneda === 'MXN') acc.mxn += sub; else acc.usd += sub;
    return acc;
  }, { mxn: 0, usd: 0 });

  return (
    <div className="print-wrapper">
      <style>{`
        body { background-color: #525659; margin: 0; } /* Fondo gris oscuro tipo visor PDF */

        /* Contenedor Principal (Hoja de papel) */
        .print-container {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 14px;
            color: #111;
            margin: 30px auto;
            max-width: 850px;
            background: white;
            padding: 40px;
            box-shadow: 0 0 20px rgba(0,0,0,0.5);
            min-height: 100vh;
        }

        /* BARRA DE HERRAMIENTAS MODERNA */
        .toolbar {
            background-color: #323639;
            color: white;
            padding: 15px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
            font-family: sans-serif;
        }

        .toolbar-group { display: flex; align-items: center; gap: 15px; }

        .btn-tool {
            display: flex; align-items: center; gap: 8px;
            padding: 8px 16px; border-radius: 6px; border: none;
            font-size: 14px; font-weight: 600; cursor: pointer; transition: 0.2s;
        }
        .btn-print { background: #82c91e; color: #fff; } /* Verde brillante */
        .btn-print:hover { background: #66a80f; }

        .btn-close { background: #495057; color: #fff; }
        .btn-close:hover { background: #343a40; }

        .select-lang {
            padding: 8px; border-radius: 4px; border: 1px solid #555;
            background: #212529; color: white; cursor: pointer;
        }

        /* Estilos del Recibo */
        header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #000; margin-bottom: 30px; padding-bottom: 15px; }
        .logo { width: 300px; height: auto; }
        h1 { font-size: 22px; font-weight: 700; margin: 0; }
        .info-box { margin-bottom: 25px; }
        .info-box p { margin: 4px 0; line-height: 1.4; }
        table { width: 100%; border-collapse: collapse; margin: 25px 0; }
        th, td { border-bottom: 1px solid #ddd; padding: 12px 8px; text-align: left; }
        th { background-color: #f8f9fa; font-weight: bold; border-top: 1px solid #000; border-bottom: 1px solid #000; }
        .totals { text-align: right; font-weight: bold; font-size: 1.1em; }
        .footer { text-align: center; font-size: 11px; color: #888; margin-top: 60px; border-top: 1px solid #ccc; padding-top: 15px; }

        @media print {
            body { background: white; }
            .toolbar { display: none !important; }
            .print-container { margin: 0; box-shadow: none; padding: 0; width: 100%; max-width: 100%; min-height: auto; }
        }
      `}</style>

      {/* BARRA FLOTANTE */}
      <div className="toolbar">
        <div className="toolbar-group">
            <Globe size={18} color="#ccc" />
            <select value={lang} onChange={e => setLang(e.target.value)} className="select-lang">
                <option value="es">Español (MX)</option>
                <option value="en">English (US)</option>
            </select>
        </div>
        <div className="toolbar-group">
            <button onClick={() => window.print()} className="btn-tool btn-print">
                <Printer size={18} /> {strings.print}
            </button>
            <button onClick={() => navigate('/')} className="btn-tool btn-close">
                <X size={18} /> {strings.close}
            </button>
        </div>
      </div>

      {/* HOJA DE PAPEL */}
      <div className="print-container">
        <header>
            <img src="https://babyblisspv.com/wp-content/uploads/2025/07/Baby-Bliss-PV-logotipo-primario-color@2x-8-1024x316.png" alt="Logo" className="logo" />
            <div style={{textAlign: 'right'}}>
                <h1>{strings.title}</h1>
                <h2 style={{margin:0, color: '#555'}}>#{data.id}</h2>
            </div>
        </header>

        <div className="info-box">
            <p><strong>{strings.date}:</strong> {formatDate(data.fecha)} <span style={{margin:'0 10px'}}>|</span> <strong>{strings.time}:</strong> {formatTime(data.fecha)}</p>
        </div>

        <div style={{display:'flex', gap: '40px', marginBottom: '20px'}}>
            <div style={{flex: 1}}>
                <h3 style={{borderBottom: '1px solid #ccc', paddingBottom: 5}}>{strings.client_info}</h3>
                <p><strong>{strings.name}:</strong> <span style={{fontSize: '1.1em'}}>{data.cliente}</span></p>
                <p><strong>{strings.property}:</strong> {data.propiedad}</p>
            </div>
            <div style={{flex: 1}}>
                <h3 style={{borderBottom: '1px solid #ccc', paddingBottom: 5}}>Periodo / Period</h3>
                <p><strong>{strings.rental_service_from}:</strong> {data.fecha_inicio}</p>
                <p><strong>{strings.rental_service_to}:</strong> {data.fecha_fin}</p>
            </div>
        </div>

        <h3>{strings.contracted_services}</h3>
        <table>
            <thead>
                <tr>
                    <th>{strings.type}</th>
                    <th style={{textAlign:'center'}}>{strings.quantity}</th>
                    <th style={{textAlign:'right'}}>{strings.price}</th>
                    <th style={{textAlign:'right'}}>{strings.total}</th>
                </tr>
            </thead>
            <tbody>
                {data.servicios && data.servicios.map((s, i) => (
                    <tr key={i}>
                        <td>{translateService(s.tipo)}</td>
                        <td style={{textAlign:'center'}}>{s.cantidad}</td>
                        <td style={{textAlign:'right'}}>{Number(s.importe).toFixed(2)} {s.moneda}</td>
                        <td style={{textAlign:'right'}}>{(s.cantidad * s.importe).toFixed(2)} {s.moneda}</td>
                    </tr>
                ))}
            </tbody>
            <tfoot>
                {totals.mxn > 0 && <tr><td colSpan="3" className="totals">{strings.total_mxn}</td><td style={{textAlign:'right'}}>{totals.mxn.toFixed(2)} MXN</td></tr>}
                {totals.usd > 0 && <tr><td colSpan="3" className="totals">{strings.total_usd}</td><td style={{textAlign:'right'}}>{totals.usd.toFixed(2)} USD</td></tr>}
            </tfoot>
        </table>

        {data.observaciones && (
            <div className="info-box" style={{background: '#f9f9f9', padding: 15, borderRadius: 5}}>
                <strong>{strings.observations}:</strong>
                <p style={{whiteSpace: 'pre-line', marginTop: 5}}>{data.observaciones}</p>
            </div>
        )}

        <div className="footer">
            <p>{strings.footer_note}</p>
            <p>www.babyblisspv.com</p>
        </div>
      </div>
    </div>
  );
}
