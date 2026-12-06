import { File, Paths } from 'expo-file-system';
import { buildEkgWaveformXml, EkgXmlExportOptions } from './buildEkgXml';

export async function saveEkgPacketAsXml(
  samples: number[],
  timestampMs: number,
  xmlConfig: EkgXmlExportOptions,
  fileName = 'ekg_waveform.xml'
): Promise<string> {
  const xmlString = buildEkgWaveformXml(samples, timestampMs, xmlConfig);
  const file = new File(Paths.document, fileName);

  await file.write(xmlString);

  // Verification: confirm file exists and is non-empty
  if (!file.exists || file.size === 0) {
    throw new Error('XML file was not written.');
  }

  return file.uri;
}