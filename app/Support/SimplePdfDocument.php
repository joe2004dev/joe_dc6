<?php

namespace App\Support;

class SimplePdfDocument
{
    private const PAGE_WIDTH = 612;

    private const PAGE_HEIGHT = 792;

    private const LEFT_MARGIN = 48;

    private const RIGHT_MARGIN = 48;

    private const TOP_MARGIN = 744;

    private const BOTTOM_MARGIN = 48;

    /**
     * @var array<int, string>
     */
    private array $pages = [];

    private int $currentPage = 0;

    private float $currentY = self::TOP_MARGIN;

    public function __construct()
    {
        $this->addPage();
    }

    public function heading(string $text, int $size = 18): void
    {
        $this->line($text, $size, 1.7);
    }

    public function subheading(string $text, int $size = 14): void
    {
        $this->line($text, $size, 1.5);
    }

    public function body(string $text, int $size = 11): void
    {
        $this->line($text, $size, 1.35);
    }

    public function divider(): void
    {
        $this->body(str_repeat('-', 78), 10);
    }

    public function spacer(float $height = 10): void
    {
        $this->currentY -= $height;

        if ($this->currentY <= self::BOTTOM_MARGIN) {
            $this->addPage();
        }
    }

    public function output(string $title = 'Document'): string
    {
        $objects = [];
        $objects[] = '<< /Type /Catalog /Pages 2 0 R >>';

        $pageRefs = [];
        $pageCount = count($this->pages);

        for ($index = 0; $index < $pageCount; $index++) {
            $pageObjectId = 4 + ($index * 2);
            $pageRefs[] = "{$pageObjectId} 0 R";
        }

        $objects[] = '<< /Type /Pages /Kids [' . implode(' ', $pageRefs) . "] /Count {$pageCount} >>";
        $objects[] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>';

        foreach ($this->pages as $content) {
            $objects[] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' . self::PAGE_WIDTH . ' ' . self::PAGE_HEIGHT . '] /Resources << /Font << /F1 3 0 R >> >> /Contents ' . (count($objects) + 2) . " 0 R >>";
            $objects[] = "<< /Length " . strlen($content) . " >>\nstream\n{$content}endstream";
        }

        $pdf = "%PDF-1.4\n";
        $offsets = [0];

        foreach ($objects as $index => $object) {
            $offsets[] = strlen($pdf);
            $pdf .= ($index + 1) . " 0 obj\n{$object}\nendobj\n";
        }

        $xrefOffset = strlen($pdf);
        $pdf .= "xref\n0 " . (count($objects) + 1) . "\n";
        $pdf .= "0000000000 65535 f \n";

        foreach ($offsets as $index => $offset) {
            if ($index === 0) {
                continue;
            }

            $pdf .= str_pad((string) $offset, 10, '0', STR_PAD_LEFT) . " 00000 n \n";
        }

        $pdf .= "trailer\n<< /Size " . (count($objects) + 1) . " /Root 1 0 R /Info << /Title (" . $this->escape($title) . ") >> >>\n";
        $pdf .= "startxref\n{$xrefOffset}\n%%EOF";

        return $pdf;
    }

    private function addPage(): void
    {
        $this->pages[] = '';
        $this->currentPage = count($this->pages) - 1;
        $this->currentY = self::TOP_MARGIN;
    }

    private function line(string $text, int $size, float $lineHeightMultiplier): void
    {
        $wrappedLines = $this->wrapText($text, $size);

        foreach ($wrappedLines as $wrappedLine) {
            $this->ensurePage($size, $lineHeightMultiplier);

            $this->pages[$this->currentPage] .= "BT\n";
            $this->pages[$this->currentPage] .= "/F1 {$size} Tf\n";
            $this->pages[$this->currentPage] .= '1 0 0 1 ' . self::LEFT_MARGIN . " {$this->currentY} Tm\n";
            $this->pages[$this->currentPage] .= '(' . $this->escape($wrappedLine) . ") Tj\n";
            $this->pages[$this->currentPage] .= "ET\n";

            $this->currentY -= $size * $lineHeightMultiplier;
        }
    }

    /**
     * @return array<int, string>
     */
    private function wrapText(string $text, int $size): array
    {
        $text = preg_replace("/\r\n|\r/", "\n", trim($text)) ?? '';

        if ($text === '') {
            return [''];
        }

        $maxChars = max(22, (int) floor((self::PAGE_WIDTH - self::LEFT_MARGIN - self::RIGHT_MARGIN) / ($size * 0.62)));
        $segments = [];

        foreach (explode("\n", $text) as $paragraph) {
            $paragraph = trim($paragraph);

            if ($paragraph === '') {
                $segments[] = '';
                continue;
            }

            $segments = [...$segments, ...explode("\n", wordwrap($paragraph, $maxChars, "\n", true))];
        }

        return $segments;
    }

    private function ensurePage(int $size, float $lineHeightMultiplier): void
    {
        if ($this->currentY - ($size * $lineHeightMultiplier) <= self::BOTTOM_MARGIN) {
            $this->addPage();
        }
    }

    private function escape(string $value): string
    {
        return str_replace(
            ['\\', '(', ')'],
            ['\\\\', '\(', '\)'],
            $value,
        );
    }
}
