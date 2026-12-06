
export interface EkgXmlExportOptions {
    deviceName: string;
    deviceAddress: string;
    samplingRateHz: number;
    unit: 'uV' | 'mV';
    leadName?: string;
}

function escapeXml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

/**
 * Converts a batch of decoded EKG samples into an XML document string.
 * Adjust tag names and attributes to match the manufacturer's sample XML.
 */
export function buildEkgWaveformXml(
    samples: number[],
    timestampMs: number,
    opts: EkgXmlExportOptions
): string {
    const lead = escapeXml(opts.leadName ?? 'Lead_I');
    const sampleNodes = samples
        .map((val, idx) => `      <sample index="${idx}">${val}</sample>`)
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<ekgWaveform>
  <device name="${escapeXml(opts.deviceName)}" address="${escapeXml(opts.deviceAddress)}" />
  <acquisition timestampMs="${timestampMs}" samplingRateHz="${opts.samplingRateHz}" unit="${escapeXml(opts.unit)}" />
  <lead name="${lead}">
    <samples count="${samples.length}">
${sampleNodes}
    </samples>
  </lead>
</ekgWaveform>`;
}